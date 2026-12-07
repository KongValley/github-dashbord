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

export function LazyImage({
  src,
  alt,
  width,
  height,
  className = '',
  eager = false,
  rootMargin = '160px 0px',
}: LazyImageProps) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [inView, setInView] = useState<boolean>(eager);
  const [loaded, setLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (eager) {
      setInView(true);
      return;
    }
    if (inView) return;

    const target = boxRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [eager, inView, rootMargin]);

  useEffect(() => {
    const img = imgRef.current;
    if (inView && img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, inView]);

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
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'low'}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className="lazy-image-img"
      />
    </span>
  );
}
