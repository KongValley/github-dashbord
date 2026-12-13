import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FolderGit2,
  HardDrive,
  Lock,
  Monitor,
  Puzzle,
  Smartphone,
  X,
} from 'lucide-react';
import { PLATFORM_LABELS, type ProjectItem } from '../data/projects';
import { LazyImage } from './LazyImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

type ModalTab = 'features' | 'engineering' | 'tech';

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('features');

  useEffect(() => {
    setActiveTab('features');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate(-1);
      } else if (e.key === 'ArrowRight') {
        onNavigate(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div className="modal-title-block">
            <LazyImage
              key={project.id}
              src={project.icon}
              alt=""
              width={66}
              height={66}
              className="modal-icon"
              eager
            />
            <div>
              <h2 id="modal-project-title" className="modal-title">
                <span>{project.name}</span>
                <span className={`version-pill ${project.assets.length > 0 ? '' : 'source-only'}`}>
                  {project.version}
                </span>
                {project.isPrivateRepo && (
                  <span className="version-pill source-only" title="该仓库当前在 GitHub 设为私有，外部访客暂不可下载">
                    <Lock size={11} style={{ marginRight: 3 }} />
                    私有仓库
                  </span>
                )}
              </h2>
              <p className="modal-sub">
                {project.subtitle} · {project.platformNote}
              </p>
            </div>
          </div>

          <div className="modal-header-controls">
            <button
              type="button"
              className="icon-btn square"
              onClick={() => onNavigate(-1)}
              aria-label="上一个项目 (←)"
              title="上一个项目 (←)"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              className="icon-btn square"
              onClick={() => onNavigate(1)}
              aria-label="下一个项目 (→)"
              title="下一个项目 (→)"
            >
              <ChevronRight size={17} />
            </button>
            <button
              type="button"
              className="icon-btn square"
              onClick={onClose}
              aria-label="关闭详情 (Esc)"
              title="关闭 (Esc)"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          <p className="modal-summary">{project.summary}</p>

          <div className="downloads-box">
            <div className="downloads-title">
              <span>获取与体验</span>
              <div style={{ display: 'flex', gap: 10, fontSize: 12, fontWeight: 500 }}>
                {project.releasePublishedAt && (
                  <span style={{ color: 'var(--text-muted)' }}>
                    发布于 {project.releasePublishedAt}
                  </span>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  <FolderGit2 size={13} />
                  <span>github.com/KongValley/{project.repoName}</span>
                </a>
              </div>
            </div>

            <div className="downloads-list">
              {project.assets.map((asset) => (
                <a key={asset.fileName} href={asset.url} className="download-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    {asset.platform === 'windows' ? (
                      <Monitor size={17} />
                    ) : asset.platform === 'android' ? (
                      <Smartphone size={17} />
                    ) : (
                      <Puzzle size={17} />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div className="download-item-label">{asset.label}</div>
                      <div
                        className="download-item-meta"
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {asset.fileName} · {asset.sizeLabel}
                      </div>
                    </div>
                  </div>
                  <Download size={15} style={{ flexShrink: 0, color: 'var(--accent)' }} />
                </a>
              ))}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="download-item"
                >
                  <div>
                    <div className="download-item-label">GitHub Pages 在线体验</div>
                    <div className="download-item-meta">浏览器本地运行 · 无需安装</div>
                  </div>
                  <ExternalLink size={15} style={{ flexShrink: 0, color: 'var(--accent)' }} />
                </a>
              )}

              {project.releaseUrl ? (
                <a
                  href={project.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="download-item"
                >
                  <div>
                    <div className="download-item-label">GitHub Release 发行说明</div>
                    <div className="download-item-meta">
                      {project.isPrivateRepo
                        ? `当前为私有仓库 ${project.releaseTag}（公开访问需先调整仓库可见性）`
                        : `查看 ${project.releaseTag} 全部产物与日志`}
                    </div>
                  </div>
                  <ExternalLink size={15} style={{ flexShrink: 0, color: 'var(--text-muted)' }} />
                </a>
              ) : (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="download-item"
                >
                  <div>
                    <div className="download-item-label">查看 GitHub 开源仓库</div>
                    <div className="download-item-meta">当前提供完整源码与文档</div>
                  </div>
                  <ExternalLink size={15} style={{ flexShrink: 0, color: 'var(--accent)' }} />
                </a>
              )}
            </div>
          </div>

          <div>
            <div className="modal-tabs" role="tablist" aria-label="项目详情维度">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'features'}
                className={`modal-tab-btn ${activeTab === 'features' ? 'active' : ''}`}
                onClick={() => setActiveTab('features')}
              >
                核心功能 ({project.features.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'engineering'}
                className={`modal-tab-btn ${activeTab === 'engineering' ? 'active' : ''}`}
                onClick={() => setActiveTab('engineering')}
              >
                工程与交互细节 ({project.engineeringNotes.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'tech'}
                className={`modal-tab-btn ${activeTab === 'tech' ? 'active' : ''}`}
                onClick={() => setActiveTab('tech')}
              >
                技术栈与存储
              </button>
            </div>

            <div style={{ marginTop: 16 }}>
              {activeTab === 'features' && (
                <div className="features-grid">
                  {project.features.map((feat) => (
                    <div key={feat.title} className="feature-card">
                      <h4>{feat.title}</h4>
                      <p>{feat.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'engineering' && (
                <ul className="notes-list">
                  {project.engineeringNotes.map((note) => (
                    <li key={note}>
                      <CheckCircle2
                        size={16}
                        style={{ flexShrink: 0, marginTop: 3, color: 'var(--success)' }}
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'tech' && (
                <div className="tech-grid">
                  <div>
                    <div
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: 'var(--text-muted)',
                        marginBottom: 8,
                      }}
                    >
                      核心依赖与框架栈
                    </div>
                    <div className="tech-pills">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="info-callout">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
                      <HardDrive size={15} />
                      <strong>本地数据与隐私策略</strong>
                    </div>
                    <div>{project.localStorageModel}</div>
                  </div>

                  <div className="info-callout" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    <strong>支持平台：</strong>
                    {project.platforms.map((p) => PLATFORM_LABELS[p]).join(' / ')}
                    <br />
                    <strong>本地工程目录：</strong>
                    {`F:\\workspace\\${project.folderName}`}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
