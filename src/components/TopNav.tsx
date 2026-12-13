import { Github, Globe, Moon, Sun } from 'lucide-react';
import { AUTHOR_PROFILE, PROJECTS } from '../data/projects';
import { LazyImage } from './LazyImage';

interface TopNavProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function TopNav({ theme, onToggleTheme }: TopNavProps) {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a href="#top" className="brand-lockup">
          <LazyImage
            src={AUTHOR_PROFILE.avatarUrl}
            alt={AUTHOR_PROFILE.name}
            width={36}
            height={36}
            className="brand-avatar"
            eager
          />
          <div className="brand-title-group">
            <span className="brand-name">KongValley · 开源作品集</span>
            <span className="brand-sub">{PROJECTS.length} 款纯本地应用与 Chrome 扩展 · 大鹏</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="页面导航">
          <a href="#showcase" className="nav-link">
            全部作品 ({PROJECTS.length})
          </a>
          <a href="#release-matrix" className="nav-link">
            版本与下载矩阵
          </a>
          <a href="#about-author" className="nav-link">
            关于作者
          </a>
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="icon-btn square"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
            title={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <a
            href={AUTHOR_PROFILE.blogUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            title={`${AUTHOR_PROFILE.blogName} · ${AUTHOR_PROFILE.blogHost}`}
          >
            <Globe size={15} />
            <span>个人博客</span>
          </a>

          <a
            href={AUTHOR_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
          >
            <Github size={15} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
