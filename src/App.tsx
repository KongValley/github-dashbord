import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Github,
  Globe,
  LayoutGrid,
  MapPin,
  Search,
  Table2,
} from 'lucide-react';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { HeroSpotlight } from './components/HeroSpotlight';
import { LazyImage } from './components/LazyImage';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { TopNav } from './components/TopNav';
import {
  AUTHOR_PROFILE,
  CATEGORY_FILTERS,
  PLATFORM_LABELS,
  PROJECTS,
  type PlatformId,
  type ProjectCategory,
  type ProjectItem,
} from './data/projects';

type ViewMode = 'grid' | 'table';
type SortKey = 'featured' | 'recent' | 'name';

const PLATFORM_FILTER_OPTIONS: { id: 'all' | PlatformId; label: string }[] = [
  { id: 'all', label: '全部平台' },
  { id: 'windows', label: 'Windows' },
  { id: 'android', label: 'Android' },
  { id: 'chrome', label: 'Chrome 扩展' },
  { id: 'web', label: 'Web 在线体验' },
];

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('kongvalley-showcase-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [category, setCategory] = useState<'all' | ProjectCategory>('all');
  const [platformFilter, setPlatformFilter] = useState<'all' | PlatformId>('all');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('kongvalley-showcase-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        !selectedProject
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const categoryCounts = useMemo(() => {
    const counts: Record<'all' | ProjectCategory, number> = {
      all: PROJECTS.length,
      docs: 0,
      extension: 0,
      reading: 0,
      lifestyle: 0,
    };
    for (const item of PROJECTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PROJECTS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (platformFilter !== 'all' && !item.platforms.includes(platformFilter)) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.subtitle,
        item.englishName,
        item.folderName,
        item.repoName,
        item.tagline,
        item.summary,
        ...item.highlights,
        ...item.techStack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...list];
    if (sortBy === 'featured') {
      sorted.sort((a, b) => a.order - b.order);
    } else if (sortBy === 'recent') {
      sorted.sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated) || a.order - b.order);
    } else {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    }
    return sorted;
  }, [category, platformFilter, searchQuery, sortBy]);

  const handleNavigateModal = (direction: -1 | 1) => {
    if (!selectedProject) return;
    const pool = filteredProjects.length > 0 ? filteredProjects : PROJECTS;
    const idx = pool.findIndex((p) => p.id === selectedProject.id);
    const currentIdx = idx === -1 ? 0 : idx;
    const nextIdx = (currentIdx + direction + pool.length) % pool.length;
    setSelectedProject(pool[nextIdx]);
  };

  return (
    <div className="studio-backdrop">
      <TopNav
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main>
        <HeroSpotlight onSelectProject={setSelectedProject} />

        <section id="showcase" className="controls-section">
          <div className="container">
            <div className="controls-bar">
              <div className="category-tabs" role="tablist" aria-label="应用分类筛选">
                {CATEGORY_FILTERS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={category === cat.id}
                    className={`cat-btn ${category === cat.id ? 'active' : ''}`}
                    onClick={() => setCategory(cat.id)}
                    title={cat.description}
                  >
                    <span>{cat.label}</span>
                    <span className="cat-count">{categoryCounts[cat.id]}</span>
                  </button>
                ))}
              </div>

              <div className="toolbar-right">
                <div className="search-box">
                  <Search size={15} className="search-icon" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索应用、特性或技术栈…"
                    aria-label="搜索应用、特性或技术栈"
                  />
                  {!searchQuery && <kbd className="search-kbd">/</kbd>}
                </div>

                <div className="segmented" aria-label="排序方式">
                  <button
                    type="button"
                    className={`seg-btn ${sortBy === 'featured' ? 'active' : ''}`}
                    onClick={() => setSortBy('featured')}
                  >
                    精选
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${sortBy === 'recent' ? 'active' : ''}`}
                    onClick={() => setSortBy('recent')}
                  >
                    最新
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${sortBy === 'name' ? 'active' : ''}`}
                    onClick={() => setSortBy('name')}
                  >
                    名称
                  </button>
                </div>

                <div className="segmented" aria-label="展示视图">
                  <button
                    type="button"
                    className={`seg-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                    title="卡片视图"
                  >
                    <LayoutGrid size={14} />
                    <span>卡片</span>
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${viewMode === 'table' ? 'active' : ''}`}
                    onClick={() => setViewMode('table')}
                    title="清单矩阵"
                  >
                    <Table2 size={14} />
                    <span>列表</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="platform-filter-row">
              <div className="platform-pills" role="group" aria-label="平台过滤">
                {PLATFORM_FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`filter-pill ${platformFilter === opt.id ? 'active' : ''}`}
                    onClick={() => setPlatformFilter(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="result-count">
                显示 {filteredProjects.length} / {PROJECTS.length} 款项目
                {platformFilter !== 'all' ? ` · ${PLATFORM_LABELS[platformFilter]}` : ''}
              </div>
            </div>
          </div>
        </section>

        <section aria-label="项目作品列表">
          <div className="container">
            {filteredProjects.length === 0 ? (
              <div className="empty-state">
                <h3>没有匹配的项目</h3>
                <p>当前筛选条件未匹配到应用，可以清除搜索词或切换分类查看全部 {PROJECTS.length} 款工具。</p>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ marginTop: 12 }}
                  onClick={() => {
                    setCategory('all');
                    setPlatformFilter('all');
                    setSearchQuery('');
                  }}
                >
                  重置全部筛选
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="projects-grid">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpenDetail={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <ComparisonMatrix
                projects={filteredProjects}
                onOpenDetail={setSelectedProject}
              />
            )}
          </div>
        </section>

        <section id="release-matrix" className="section-block">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">全系列版本与下载矩阵</h2>
                <p className="section-desc">
                  全部 {PROJECTS.length} 款项目托管于 GitHub（@KongValley），点击即可直达对应 Releases 安装包或源码仓库。
                </p>
              </div>
            </div>

            <ComparisonMatrix projects={PROJECTS} onOpenDetail={setSelectedProject} />
          </div>
        </section>
      </main>

      <footer id="about-author" className="studio-footer">
        <div className="container footer-grid">
          <div className="author-card">
            <LazyImage
              src={AUTHOR_PROFILE.avatarUrl}
              alt={AUTHOR_PROFILE.name}
              width={56}
              height={56}
              className="author-avatar"
            />
            <div>
              <div className="author-name">
                <span>{AUTHOR_PROFILE.name}</span>
                <span className="version-pill">@{AUTHOR_PROFILE.handle}</span>
              </div>
              <p className="author-bio">
                {AUTHOR_PROFILE.tagline} ·{' '}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <MapPin size={12} /> {AUTHOR_PROFILE.location}
                </span>
              </p>
            </div>
          </div>

          <div className="footer-links">
            <a
              href={AUTHOR_PROFILE.blogUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              title={`${AUTHOR_PROFILE.blogName} · ${AUTHOR_PROFILE.blogHost}`}
            >
              <Globe size={15} />
              <span>{AUTHOR_PROFILE.blogName} · {AUTHOR_PROFILE.blogHost}</span>
            </a>
            <a
              href={AUTHOR_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <Github size={15} />
              <span>访问 GitHub 主页</span>
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}

export default App;
