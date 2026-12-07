import { Download, ExternalLink, FolderGit2 } from 'lucide-react';
import { PLATFORM_LABELS, type ProjectItem } from '../data/projects';
import { LazyImage } from './LazyImage';

interface ComparisonMatrixProps {
  projects: ProjectItem[];
  onOpenDetail: (project: ProjectItem) => void;
}

export function ComparisonMatrix({ projects, onOpenDetail }: ComparisonMatrixProps) {
  return (
    <div className="matrix-wrap">
      <table className="matrix-table">
        <thead>
          <tr>
            <th>应用名称</th>
            <th>分类</th>
            <th>最新版本</th>
            <th>适配平台</th>
            <th>核心引擎 / 本地存储</th>
            <th>快速下载与仓库</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => {
            const winAsset = project.assets.find((a) => a.platform === 'windows');
            const apkAsset = project.assets.find((a) => a.platform === 'android');

            return (
              <tr key={project.id}>
                <td>
                  <button
                    type="button"
                    onClick={() => onOpenDetail(project)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      padding: 0,
                      textAlign: 'left',
                      color: 'inherit',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 11,
                    }}
                  >
                    <div className="matrix-app-cell">
                      <LazyImage
                        src={project.icon}
                        alt=""
                        width={34}
                        height={34}
                        className="matrix-icon-box"
                      />
                      <div>
                        <div style={{ fontWeight: 700 }}>{project.name}</div>
                        <div
                          style={{
                            fontSize: 11.5,
                            color: 'var(--text-muted)',
                            fontFamily: 'var(--font-mono)',
                          }}
                        >
                          {project.folderName}
                        </div>
                      </div>
                    </div>
                  </button>
                </td>
                <td>{project.categoryLabel}</td>
                <td>
                  <span
                    className={`version-pill ${project.assets.length > 0 ? '' : 'source-only'}`}
                  >
                    {project.version}
                  </span>
                </td>
                <td>
                  <div className="platform-tags">
                    {project.platforms.map((plat) => (
                      <span key={plat} className="platform-tag">
                        {PLATFORM_LABELS[plat]}
                      </span>
                    ))}
                  </div>
                </td>
                <td style={{ maxWidth: 260, color: 'var(--text-secondary)', fontSize: 12.5 }}>
                  {project.highlights.slice(0, 2).join(' · ')}
                </td>
                <td>
                  <div className="matrix-dl-group">
                    {winAsset && (
                      <a
                        href={winAsset.url}
                        className="dl-pill"
                        title={`${winAsset.fileName} (${winAsset.sizeLabel})`}
                      >
                        <Download size={12} />
                        <span>Win ({winAsset.sizeLabel})</span>
                      </a>
                    )}
                    {apkAsset && (
                      <a
                        href={apkAsset.url}
                        className="dl-pill"
                        title={`${apkAsset.fileName} (${apkAsset.sizeLabel})`}
                      >
                        <Download size={12} />
                        <span>APK ({apkAsset.sizeLabel})</span>
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="dl-pill"
                      >
                        <ExternalLink size={12} />
                        <span>Web 体验</span>
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="dl-pill"
                    >
                      <FolderGit2 size={12} />
                      <span>仓库</span>
                    </a>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
