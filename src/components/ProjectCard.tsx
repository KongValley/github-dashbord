import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  Lock,
  Monitor,
  Puzzle,
  Smartphone,
} from 'lucide-react';
import { PLATFORM_LABELS, type ProjectItem } from '../data/projects';
import { LazyImage } from './LazyImage';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenDetail: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onOpenDetail }: ProjectCardProps) {
  const hasReleases = project.assets.length > 0;
  const winAsset = project.assets.find((a) => a.platform === 'windows');
  const apkAsset = project.assets.find((a) => a.platform === 'android');
  const chromeAsset = project.assets.find((a) => a.platform === 'chrome');

  return (
    <article className="project-card">
      <div className="card-top">
        <div className="card-identity">
          <LazyImage
            src={project.icon}
            alt={`${project.name} 图标`}
            width={58}
            height={58}
            className="card-icon-wrap"
          />
          <div className="card-titles">
            <h3 className="card-title">
              <span>{project.name}</span>
              <span className={`version-pill ${hasReleases ? '' : 'source-only'}`}>
                {project.version}
              </span>
              {project.isPrivateRepo && (
                <span
                  className="version-pill source-only"
                  title="该仓库当前在 GitHub 设为私有，外部访客暂不可访问下载"
                >
                  <Lock size={11} style={{ marginRight: 3 }} />
                  私有仓库
                </span>
              )}
            </h3>
            <p className="card-subtitle">{project.subtitle}</p>
          </div>
        </div>

        <div className="card-badges">
          <span className="cat-badge">{project.categoryLabel}</span>
          <span className="cat-badge" style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
            {project.lastUpdated}
          </span>
        </div>
      </div>

      <p className="card-tagline">{project.tagline}</p>

      <div className="highlights-row">
        {project.highlights.map((hl) => (
          <span key={hl} className="highlight-tag">
            {hl}
          </span>
        ))}
      </div>

      <div className="card-meta-row">
        <div className="platform-tags" aria-label="支持平台">
          {project.platforms.map((plat) => (
            <span key={plat} className="platform-tag">
              {plat === 'windows' && <Monitor size={12} />}
              {plat === 'android' && <Smartphone size={12} />}
              {plat === 'chrome' && <Puzzle size={12} />}
              {plat === 'web' && <Globe size={12} />}
              {PLATFORM_LABELS[plat]}
            </span>
          ))}
        </div>

        <div className="card-actions">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-card-ghost"
              title="打开 GitHub Pages 在线版"
            >
              <ExternalLink size={13} />
              <span>在线体验</span>
            </a>
          )}

          {winAsset && (
            <a
              href={winAsset.url}
              className="btn-card-ghost"
              title={`下载 ${winAsset.fileName} (${winAsset.sizeLabel})`}
            >
              <Download size={13} />
              <span>Win</span>
            </a>
          )}

          {apkAsset && (
            <a
              href={apkAsset.url}
              className="btn-card-ghost"
              title={`下载 ${apkAsset.fileName} (${apkAsset.sizeLabel})`}
            >
              <Download size={13} />
              <span>APK</span>
            </a>
          )}

          {chromeAsset && (
            <a
              href={chromeAsset.url}
              className="btn-card-ghost"
              title={`下载 ${chromeAsset.fileName} (${chromeAsset.sizeLabel})`}
            >
              <Download size={13} />
              <span>ZIP</span>
            </a>
          )}

          {!hasReleases && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-card-ghost"
              title="查看 GitHub 仓库源码"
            >
              <FolderGit2 size={13} />
              <span>源码</span>
            </a>
          )}

          <button
            type="button"
            className="btn-card-primary"
            onClick={() => onOpenDetail(project)}
          >
            <span>功能详情</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
