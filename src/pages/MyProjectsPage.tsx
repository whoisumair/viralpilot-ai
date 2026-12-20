import { useMemo, useState } from 'react';
import { FolderX, LayoutGrid, List, Plus, Search } from 'lucide-react';
import { ProjectType } from '../types';
import { useStudio } from '../context/StudioContext';
import { StudioShell } from '../components/StudioShell';
import { SafeImage } from '../components/SafeImage';

const TYPE_COLOR: Record<ProjectType, string> = {
  script: 'text-primary',
  thumbnail: 'text-secondary',
  caption: 'text-on-surface',
  idea: 'text-success',
};

const TYPE_LABEL: Record<ProjectType, string> = {
  script: 'Script',
  thumbnail: 'Thumbnail',
  caption: 'Captions',
  idea: 'Idea',
};

export function MyProjectsPage() {
  const { navigate, projects, duplicateProject, deleteProject } = useStudio();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | ProjectType>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'score' | 'az'>('newest');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = projects.filter((p) => {
      const matchType = filterType === 'all' || p.type === filterType;
      const matchText =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.platform.toLowerCase().includes(q);
      return matchType && matchText;
    });

    if (sortBy === 'score') {
      return [...list].sort((a, b) => (b.viralScore ?? 0) - (a.viralScore ?? 0));
    }
    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [projects, search, filterType, sortBy]);

  const openProject = (id: string, type: ProjectType) => {
    const target =
      type === 'script' ? 'script' : type === 'thumbnail' ? 'thumbnail' : type === 'caption' ? 'captions' : 'ideas';
    navigate(target, { activeProjectId: id });
  };

  return (
    <StudioShell
      header={
        <>
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="font-headline text-[19px] sm:text-[22px] font-semibold text-on-surface whitespace-nowrap">
              My Projects
            </h1>
            <span className="font-mono text-[12px] text-on-surface-variant tabular-nums whitespace-nowrap">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-0.5 p-1 rounded-xl bg-surface-container-low border border-outline-variant">
              <button
                type="button"
                onClick={() => setLayout('grid')}
                aria-label="Grid view"
                className={`p-1.5 rounded-lg transition-colors ${
                  layout === 'grid'
                    ? 'bg-surface-container-high text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLayout('list')}
                aria-label="List view"
                className={`p-1.5 rounded-lg transition-colors ${
                  layout === 'list'
                    ? 'bg-surface-container-high text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('script')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-9 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>New Project</span>
            </button>
          </div>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto flex flex-col gap-6">
        {/* Search / Filter / Sort */}
        <section className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search scripts, captions, thumbnails..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | ProjectType)}
              className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
            >
              <option value="all">All Types</option>
              <option value="script">Scripts</option>
              <option value="thumbnail">Thumbnails</option>
              <option value="caption">Captions</option>
              <option value="idea">Ideas</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'score' | 'az')}
              className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
            >
              <option value="newest">Newest First</option>
              <option value="score">Highest Viral Score</option>
              <option value="az">A–Z</option>
            </select>
          </div>
        </section>

        {filtered.length === 0 ? (
          <section className="p-12 rounded-2xl bg-surface-container border border-outline-variant text-center flex flex-col items-center gap-4">
            <FolderX className="w-9 h-9 text-outline" />
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">No matching projects found</h2>
            <p className="text-[14px] text-on-surface-variant max-w-md">
              Try clearing your search filter or create a new AI script, caption batch, or thumbnail.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setFilterType('all');
              }}
              className="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[13px] font-medium transition-colors"
            >
              Reset Filters
            </button>
          </section>
        ) : (
          <section
            className={
              layout === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch'
                : 'grid grid-cols-1 gap-3'
            }
          >
            {filtered.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between gap-4 p-5 rounded-2xl bg-surface-container border border-outline-variant"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className={`font-medium ${TYPE_COLOR[proj.type]}`}>{TYPE_LABEL[proj.type]}</span>
                    <span className="font-mono text-outline">{proj.updatedAt}</span>
                  </div>
                  {proj.image && (
                    <SafeImage
                      src={proj.image}
                      alt={proj.title}
                      className={`w-full object-cover rounded-xl border border-outline-variant ${
                        layout === 'grid' ? 'h-32' : 'h-44 sm:h-40'
                      }`}
                    />
                  )}
                  <h2 className="font-headline text-[18px] font-semibold text-on-surface leading-snug">
                    {proj.title}
                  </h2>
                  <p className="text-[13px] text-on-surface-variant">
                    {proj.platform} · {proj.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant text-[13px]">
                  <button
                    type="button"
                    onClick={() => openProject(proj.id, proj.type)}
                    className="font-medium text-primary hover:underline"
                  >
                    {proj.type === 'idea' ? 'Open' : 'Edit'}
                  </button>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => duplicateProject(proj.id)}
                      className="text-[12px] font-medium text-on-surface-variant hover:text-on-surface"
                    >
                      Duplicate
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProject(proj.id)}
                      className="text-[12px] font-medium text-error hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </StudioShell>
  );
}
