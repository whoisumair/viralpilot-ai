import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { CalendarPost } from '../types';
import { useStudio } from '../context/StudioContext';
import { WEEK_DAYS } from '../data/assets';
import { StudioShell } from '../components/StudioShell';

const PLATFORM_DOT: Record<CalendarPost['platform'], string> = {
  YouTube: 'bg-error',
  TikTok: 'bg-secondary',
  Instagram: 'bg-primary',
  Facebook: 'bg-tertiary',
};

const STATUS_STYLE: Record<CalendarPost['status'], string> = {
  Scheduled: 'text-warning',
  Draft: 'text-on-surface-variant',
  Ready: 'text-success',
  Published: 'text-success',
};

const NEXT_STATUS: Record<CalendarPost['status'], CalendarPost['status']> = {
  Draft: 'Ready',
  Ready: 'Scheduled',
  Scheduled: 'Published',
  Published: 'Draft',
};

export function ContentCalendarPage() {
  const { calendarPosts, addCalendarPost, moveCalendarPost, updateCalendarPostStatus, deleteCalendarPost } =
    useStudio();

  const [view, setView] = useState<'weekly' | 'monthly'>('weekly');
  const [modalOpen, setModalOpen] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropHoverDay, setDropHoverDay] = useState<string | null>(null);

  const [newTitle, setNewTitle] = useState('');
  const [newPlatform, setNewPlatform] = useState<CalendarPost['platform']>('YouTube');
  const [newDay, setNewDay] = useState('Wed 23');
  const [newTime, setNewTime] = useState('4:00 PM');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addCalendarPost({
      title: newTitle.trim(),
      platform: newPlatform,
      dayKey: newDay,
      time: newTime.trim() || '4:00 PM',
      status: 'Scheduled',
    });
    setNewTitle('');
    setModalOpen(false);
  };

  const monthDays = Array.from({ length: 14 }, (_, i) => i + 13);

  return (
    <StudioShell
      header={
        <>
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="font-headline text-[19px] sm:text-[22px] font-semibold text-on-surface whitespace-nowrap">
              Content Calendar
            </h1>
            <span className="hidden sm:inline font-mono text-[12px] text-on-surface-variant whitespace-nowrap">
              December 2026
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-0.5 p-1 rounded-xl bg-surface-container-low border border-outline-variant">
              <button
                type="button"
                onClick={() => setView('weekly')}
                className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap ${
                  view === 'weekly'
                    ? 'bg-surface-container-high text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Weekly
              </button>
              <button
                type="button"
                onClick={() => setView('monthly')}
                className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap ${
                  view === 'monthly'
                    ? 'bg-surface-container-high text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Monthly
              </button>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-9 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Schedule Post</span>
            </button>
          </div>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto flex flex-col gap-5">
        {/* Platform Legend */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-[13px] text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-error" />
              YouTube
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
              TikTok
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              Instagram
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
              Facebook
            </span>
          </div>
          <span className="text-[12px] text-on-surface-variant">
            Drag cards between days to reschedule · Click status to advance
          </span>
        </div>

        {view === 'weekly' ? (
          <section className="grid grid-cols-1 md:grid-cols-7 gap-3 items-stretch">
            {WEEK_DAYS.map((day) => {
              const posts = calendarPosts.filter((p) => p.dayKey === day.key);
              const isHover = dropHoverDay === day.key;
              return (
                <div
                  key={day.key}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDropHoverDay(day.key);
                  }}
                  onDragLeave={() => setDropHoverDay((prev) => (prev === day.key ? null : prev))}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (draggedId) {
                      moveCalendarPost(draggedId, day.key);
                    }
                    setDraggedId(null);
                    setDropHoverDay(null);
                  }}
                  className={`flex flex-col gap-2.5 p-3 rounded-2xl border min-h-[260px] transition-colors ${
                    isHover
                      ? 'bg-surface-container-high border-primary'
                      : 'bg-surface-container border-outline-variant'
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-outline-variant text-[12px]">
                    <span className={`font-medium ${day.isToday ? 'text-primary' : 'text-on-surface'}`}>
                      {day.label}
                    </span>
                    {day.isToday && <span className="font-mono text-[11px] text-primary">Today</span>}
                  </div>

                  {posts.map((post) => (
                    <article
                      key={post.id}
                      draggable
                      onDragStart={() => setDraggedId(post.id)}
                      onDragEnd={() => {
                        setDraggedId(null);
                        setDropHoverDay(null);
                      }}
                      className="p-3 rounded-xl bg-surface-container-high border border-outline-variant cursor-grab active:cursor-grabbing flex flex-col gap-2 hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${PLATFORM_DOT[post.platform]}`} />
                        <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                          {post.time}
                        </span>
                      </div>
                      <p className="text-[13px] font-medium leading-snug text-on-surface">{post.title}</p>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => updateCalendarPostStatus(post.id, NEXT_STATUS[post.status])}
                          title="Click to change status"
                          className={`text-[11px] font-medium hover:underline ${STATUS_STYLE[post.status]}`}
                        >
                          {post.status}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteCalendarPost(post.id)}
                          aria-label={`Delete ${post.title}`}
                          className="text-outline hover:text-error transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              );
            })}
          </section>
        ) : (
          <section className="p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant">
            <div className="grid grid-cols-7 gap-2 text-center mb-3 text-[12px] font-medium text-on-surface-variant">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {monthDays.map((num) => {
                const matchDay = WEEK_DAYS.find((w) => w.dayNum === num);
                const count = matchDay ? calendarPosts.filter((p) => p.dayKey === matchDay.key).length : 0;
                const isToday = num === 20;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      if (matchDay) {
                        setNewDay(matchDay.key);
                        setModalOpen(true);
                      }
                    }}
                    className={`h-20 p-2 rounded-xl border text-left flex flex-col justify-between transition-colors ${
                      isToday
                        ? 'bg-surface-container-high border-primary text-primary'
                        : 'bg-surface-container-low border-outline-variant hover:border-primary/40 text-on-surface'
                    }`}
                  >
                    <span className="font-mono text-[12px] tabular-nums">{num}</span>
                    {count > 0 && (
                      <span className="text-[11px] font-medium text-secondary truncate">
                        {count} {count === 1 ? 'post' : 'posts'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Schedule Post Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 bg-scrim/70 backdrop-blur-sm flex items-center justify-center p-4">
            <form
              onSubmit={handleAdd}
              className="w-full max-w-md rounded-2xl bg-surface-container border border-outline-variant p-6 flex flex-col gap-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-[18px] font-semibold text-on-surface">Schedule Post</h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="text-on-surface-variant hover:text-on-surface p-1 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-on-surface">Post title</span>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Q4 Creator Gear Breakdown"
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-on-surface">Platform</span>
                  <select
                    value={newPlatform}
                    onChange={(e) => setNewPlatform(e.target.value as CalendarPost['platform'])}
                    className="px-3 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
                  >
                    <option value="YouTube">YouTube</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-on-surface">Day</span>
                  <select
                    value={newDay}
                    onChange={(e) => setNewDay(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
                  >
                    {WEEK_DAYS.map((d) => (
                      <option key={d.key} value={d.key}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-on-surface">Time</span>
                <input
                  type="text"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
                />
              </label>
              <button
                type="submit"
                className="w-full py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[14px] font-medium transition-colors"
              >
                Confirm Schedule
              </button>
            </form>
          </div>
        )}
      </div>
    </StudioShell>
  );
}
