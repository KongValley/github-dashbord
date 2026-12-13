import { useEffect, useRef, useState } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  eager?: boolean;
  rootMargin?: string;
}

/** Tracks URLs that have finished loading in this browser session to avoid re-flashing skeletons. */
const loadedSrcCache = new Set<string>();

interface ObserverEntryPool {
  observer: IntersectionObserver;
  callbacks: Map<Element, () => void>;
}

const observerPools = new Map<string, ObserverEntryPool>();

function observeIntersection(
  target: Element,
  rootMargin: string,
  onEnterView: () => void,
): () => void {
  let pool = observerPools.get(rootMargin);
  if (!pool) {
    const callbacks = new Map<Element, () => void>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              callbacks.delete(entry.target);
              observer.unobserve(entry.target);
              cb();
            }
          }
        }
      },
      { rootMargin, threshold: 0.01 },
    );
    pool = { observer, callbacks };
    observerPools.set(rootMargin, pool);
  }

  pool.callbacks.set(target, onEnterView);
  pool.observer.observe(target);

  return () => {
    pool!.callbacks.delete(target);
    pool!.observer.unobserve(target);
  };
}

/** Viewport-deferred image wrapper with a shared IntersectionObserver pool and session cache. */
export function LazyImage({
  src,
  alt,
  width,
  height,
  className = '',
  eager = false,
  rootMargin = '480px 0px',
}: LazyImageProps) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const prevSrcRef = useRef<string>(src);

  const [inView, setInView] = useState<boolean>(() => eager || loadedSrcCache.has(src));
  const [loaded, setLoaded] = useState<boolean>(() => loadedSrcCache.has(src));

  useEffect(() => {
    if (prevSrcRef.current === src) return;
    prevSrcRef.current = src;
    if (loadedSrcCache.has(src)) {
      setInView(true);
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  useEffect(() => {
    if (eager || loadedSrcCache.has(src)) {
      setInView(true);
      return;
    }
    if (inView) return;

    const target = boxRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    return observeIntersection(target, rootMargin, () => setInView(true));
  }, [eager, inView, rootMargin, src]);

  useEffect(() => {
    if (!inView) return;
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      loadedSrcCache.add(src);
      setLoaded(true);
    }
  }, [inView, src]);

  const handleReady = () => {
    loadedSrcCache.add(src);
    setLoaded(true);
  };

  return (
    <span
      ref={boxRef}
      className={`lazy-image-box ${loaded ? 'is-loaded' : 'is-loading'} ${className}`.trim()}
      style={{ width, height }}
    >
      <img
        ref={imgRef}
        src={inView ? src : undefined}
        data-src={inView ? undefined : src}
        alt={alt}
        width={width}
        height={height}
        loading={inView ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={handleReady}
        onError={() => setLoaded(true)}
        className="lazy-image-img"
      />
    </span>
  );
}
