import { useState } from 'react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  Lock,
  Monitor,
  Puzzle,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { AUTHOR_PROFILE, PLATFORM_LABELS, PROJECTS, type ProjectItem } from '../data/projects';
import { LazyImage } from './LazyImage';

interface HeroSpotlightProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
const RELEASED_COUNT = PROJECTS.filter((p) => p.assets.length > 0).length;

export function HeroSpotlight({ onSelectProject }: HeroSpotlightProps) {
  const [activeId, setActiveId] = useState<string>(FEATURED_PROJECTS[0]?.id ?? PROJECTS[0].id);
  const activeProject =
    FEATURED_PROJECTS.find((p) => p.id === activeId) ?? FEATURED_PROJECTS[0] ?? PROJECTS[0];

  const primaryWinAsset = activeProject.assets.find((a) => a.platform === 'windows');
  const primaryAndroidAsset = activeProject.assets.find((a) => a.platform === 'android');
  const primaryChromeAsset = activeProject.assets.find((a) => a.platform === 'chrome');

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>
              {AUTHOR_PROFILE.location} · @{AUTHOR_PROFILE.handle} · Flutter 3 & Chrome MV3
            </span>
          </div>

          <h1 className="hero-title">
            {PROJECTS.length} 款纯本地应用与扩展，
            <br />
            <span className="hero-title-accent">离线可用、轻量克制、隐私优先。</span>
          </h1>

          <p className="hero-desc">
            集中展示个人近来基于 Flutter 与 Chrome Manifest V3 打造并持续迭代的 {PROJECTS.length} 个核心项目——涵盖 PDF/OFD
            标注、网页截图录屏、极简新标签页、智能分流代理、Android 隐私输入法、Markdown 块笔记、局域网快传、TXT 编码整理、文档扫描 OCR、本地漫画与小说阅读、记账、运动打卡与
            BioClock 健康记录。全部坚持<strong>零强制云端、纯本地持久化与原生平台体验</strong>。
          </p>

          <div className="hero-cta-row">
            <a href="#showcase" className="btn-primary">
              <span>浏览全部 {PROJECTS.length} 款应用</span>
              <ArrowRight size={16} />
            </a>
            <a href="#release-matrix" className="btn-secondary">
              <Download size={16} />
              <span>下载矩阵 & 发行版</span>
            </a>
            <a
              href={AUTHOR_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Github size={16} />
              <span>@{AUTHOR_PROFILE.handle}</span>
            </a>
          </div>

          <div className="fact-strip" aria-label="项目合集概览">
            <div className="fact-box">
              <div className="fact-value">{PROJECTS.length}</div>
              <div className="fact-label">开源应用与扩展</div>
            </div>
            <div className="fact-box">
              <div className="fact-value">
                {RELEASED_COUNT} / {PROJECTS.length}
              </div>
              <div className="fact-label">全系列已发 GitHub Release</div>
            </div>
            <div className="fact-box">
              <div className="fact-value">跨端 · MV3</div>
              <div className="fact-label">桌面 · 移动 · Chrome 扩展</div>
            </div>
            <div className="fact-box">
              <div className="fact-value">100%</div>
              <div className="fact-label">本地存储与隐私优先</div>
            </div>
          </div>
        </div>

        <aside className="spotlight-panel" aria-label="近期重点作品速览">
          <div className="spotlight-tabs" role="tablist" aria-label="切换推荐项目">
            {FEATURED_PROJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === activeProject.id}
                className={`spotlight-tab ${item.id === activeProject.id ? 'active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <LazyImage
                  src={item.icon}
                  alt=""
                  width={18}
                  height={18}
                  className="spotlight-tab-icon"
                  eager
                />
                <span>{item.name.split(' · ')[0]}</span>
              </button>
            ))}
          </div>

          <div className="spotlight-body">
            <div className="spotlight-head">
              <LazyImage
                key={activeProject.id}
                src={activeProject.icon}
                alt={activeProject.name}
                width={56}
                height={56}
                className="spotlight-icon"
                eager
              />
              <div>
                <div className="spotlight-title-row">
                  <h2 className="spotlight-name">{activeProject.name}</h2>
                  <span className="version-pill">{activeProject.version}</span>
                  {activeProject.isPrivateRepo && (
                    <span className="version-pill source-only" title="该仓库当前在 GitHub 设为私有，外部访客暂不可下载">
                      <Lock size={11} style={{ marginRight: 3 }} />
                      私有仓库
                    </span>
                  )}
                </div>
                <div className="spotlight-sub">{activeProject.subtitle}</div>
              </div>
            </div>

            <p className="spotlight-summary">{activeProject.summary}</p>

            <div className="spotlight-chips">
              {activeProject.highlights.map((tag) => (
                <span key={tag} className="chip">
                  <Sparkles size={11} />
                  {tag}
                </span>
              ))}
            </div>

            <div className="spotlight-actions">
              <div className="platform-tags">
                {activeProject.platforms.map((plat) => (
                  <span key={plat} className="platform-tag">
                    {plat === 'windows' && <Monitor size={12} />}
                    {plat === 'android' && <Smartphone size={12} />}
                    {plat === 'chrome' && <Puzzle size={12} />}
                    {PLATFORM_LABELS[plat]}
                  </span>
                ))}
              </div>

              <div className="card-actions">
                {activeProject.liveDemoUrl && (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-card-ghost"
                  >
                    <ExternalLink size={13} />
                    <span>Web 试玩</span>
                  </a>
                )}
                {primaryWinAsset && (
                  <a href={primaryWinAsset.url} className="btn-card-ghost" title={primaryWinAsset.fileName}>
                    <Download size={13} />
                    <span>Win</span>
                  </a>
                )}
                {primaryAndroidAsset && (
                  <a href={primaryAndroidAsset.url} className="btn-card-ghost" title={primaryAndroidAsset.fileName}>
                    <Download size={13} />
                    <span>APK</span>
                  </a>
                )}
                {primaryChromeAsset && (
                  <a href={primaryChromeAsset.url} className="btn-card-ghost" title={primaryChromeAsset.fileName}>
                    <Download size={13} />
                    <span>ZIP</span>
                  </a>
                )}
                <button
                  type="button"
                  className="btn-card-primary"
                  onClick={() => onSelectProject(activeProject)}
                >
                  <span>详情</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>

          <div className="spotlight-footer-meta">
            <span>仓库：{activeProject.repoName}</span>
            <span>最近更新：{activeProject.lastUpdated}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
