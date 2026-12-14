import { NavLink } from 'react-router-dom'
import {
  Home, GitBranch, FolderTree, Settings, Activity,
  GitCommit, MessageSquare, Workflow, GitPullRequestArrow,
  GitMerge, AlertTriangle, Users, FileText, EyeOff, CircleDot,
  Kanban, Zap, AlertCircle, CheckCircle, Search, Menu, X,
  BookOpen, ClipboardCheck, Monitor, Pencil, History,
  Command, RefreshCw, Shield, Wrench, Tag, MessagesSquare,
  FolderPlus, FilePen, RotateCcw, GitCommitHorizontal, GitCompare,
  BookMarked, Undo2
} from 'lucide-react'
import { useState, type ComponentType, type SVGProps } from 'react'
import sectionsData from '../data/sections.json'

/** Local GitHub icon (brand icons were removed in lucide-react v1) */
function Github({ size = 24, className, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Home, GitBranch, FolderTree, Settings, Activity,
  GitCommit, MessageSquare, Workflow, GitPullRequestArrow,
  GitMerge, AlertTriangle, Users, FileText, EyeOff, CircleDot,
  Kanban, Zap, AlertCircle, CheckCircle, BookOpen, ClipboardCheck,
  Github, Monitor, Pencil, History, Command, RefreshCw, Shield,
  Search, Wrench, Tag, MessagesSquare, FolderPlus, FilePen,
  RotateCcw, GitCommitHorizontal, GitCompare, BookMarked, Undo2,
  FileDiff: GitCompare,
}

interface Section {
  id: string
  title: string
  icon: string
  path: string
  group?: string
}

interface SidebarProps {
  searchQuery: string
  setSearchQuery: (q: string) => void
}

export default function Sidebar({ searchQuery, setSearchQuery }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const sections = sectionsData.sections as Section[]

  const filtered = sections.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.group || '').toLowerCase().includes(searchQuery.toLowerCase())
  )

  const groups: { name: string; items: Section[] }[] = []
  for (const s of filtered) {
    const g = s.group || 'Other'
    const last = groups[groups.length - 1]
    if (last && last.name === g) last.items.push(s)
    else groups.push({ name: g, items: [s] })
  }

  const NavContent = () => (
    <>
      <div className="shrink-0 border-b border-[var(--color-github-border)] p-4">
        <NavLink to="/" onClick={() => setMobileOpen(false)} className="mb-4 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-300">
            <BookMarked size={19} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold leading-tight text-[var(--color-github-text)]">GitHub Knowledge Hub</span>
            <span className="mt-1 block truncate text-[10px] text-[var(--color-github-muted)]">ITOL developer resources</span>
          </span>
        </NavLink>
        <label className="relative block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-github-muted)]" />
          <input
            type="search"
            aria-label="Search the knowledge hub"
            placeholder="Search knowledge base..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-github-border)] bg-[#0d1117] py-2 pl-9 pr-3 text-sm text-[var(--color-github-text)] placeholder:text-[var(--color-github-muted)] focus:border-[var(--color-github-blue)] focus:outline-none"
          />
        </label>
      </div>
      <nav aria-label="Knowledge hub navigation" className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-2 space-y-3">
        {groups.length === 0 && (
          <p className="px-3 py-6 text-sm text-[var(--color-github-muted)]">No matching topics. Try another search.</p>
        )}
        {groups.map((group) => (
          <div key={group.name}>
            <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-github-muted)]">
              {group.name}
            </p>
            <div className="space-y-0.5">
              {group.items.map((section) => {
                const Icon = iconMap[section.icon] || GitBranch
                return (
                  <NavLink
                    key={section.id}
                    to={section.path}
                    end={section.path === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-blue-400/10 font-medium text-blue-200'
                          : 'text-[var(--color-github-muted)] hover:bg-white/[0.04] hover:text-[var(--color-github-text)]'
                      }`
                    }
                  >
                    <Icon size={16} className="shrink-0 opacity-80" />
                    <span className="truncate">{section.title}</span>
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="shrink-0 border-t border-[var(--color-github-border)] px-4 py-3">
        <p className="text-[10px] leading-5 text-[var(--color-github-muted)]">A shared reference for learning, mentoring and development practice.</p>
      </div>
    </>
  )

  return (
    <>
      <button
        type="button"
        className="fixed left-3 top-3 z-50 rounded-lg border border-[var(--color-github-border)] bg-[#161b22] p-2 lg:hidden"
        onClick={() => setMobileOpen((open) => !open)}
        aria-label="Toggle navigation"
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-72 shrink-0 flex-col border-r border-[var(--color-github-border)] bg-[#0d1117] transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <NavContent />
      </aside>
    </>
  )
}
