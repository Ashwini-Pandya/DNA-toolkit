import {
  Activity,
  BookOpen,
  Dna,
  LayoutDashboard,
  RefreshCw,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { API_BASE_URL } from '@/api/dnaApi';

export type NavSection = 'analyzer' | 'overview' | 'docs';

export type BackendStatus = 'checking' | 'online' | 'offline';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  backendStatus: BackendStatus;
  backendMessage?: string;
  onCheckHealth: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: typeof Dna }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'analyzer', label: 'Sequence Analyzer', icon: Dna },
  { id: 'docs', label: 'User Guide', icon: BookOpen },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  backendStatus,
  backendMessage,
  onCheckHealth,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 transition-transform duration-200 lg:static lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xs">
              <Dna className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
                GeneLab
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                DNA Sequence Analyzer
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-3" aria-label="Primary">
          <div className="px-3 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Workspace
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onCloseMobile();
                }}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/70 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100',
                )}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    isActive
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500',
                  )}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Backend Connection Status */}
        <div className="border-t border-slate-200 dark:border-slate-800 p-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60 p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'h-2.5 w-2.5 rounded-full',
                    backendStatus === 'online' && 'bg-emerald-500',
                    backendStatus === 'offline' && 'bg-red-500',
                    backendStatus === 'checking' &&
                      'bg-amber-400 animate-pulse',
                  )}
                />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {backendStatus === 'online' && 'FastAPI Connected'}
                  {backendStatus === 'offline' && 'Backend Offline'}
                  {backendStatus === 'checking' && 'Checking API...'}
                </span>
              </div>
              <button
                type="button"
                onClick={onCheckHealth}
                className="rounded p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
                title="Refresh backend connection"
                aria-label="Refresh backend connection"
              >
                <RefreshCw
                  className={cn(
                    'h-3.5 w-3.5',
                    backendStatus === 'checking' && 'animate-spin',
                  )}
                />
              </button>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate">
              <Activity className="h-3 w-3 shrink-0 text-slate-400 dark:text-slate-500" />
              <span className="truncate" title={API_BASE_URL}>
                {API_BASE_URL}
              </span>
            </div>
            {backendMessage && backendStatus === 'online' && (
              <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-400 truncate">
                {backendMessage}
              </p>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
