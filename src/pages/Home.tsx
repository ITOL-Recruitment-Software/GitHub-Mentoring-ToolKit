import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  BookMarked,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  FolderGit2,
  Search,
  ShieldCheck,
  Terminal,
  Wrench,
  Workflow,
  FileText,
  CircleHelp,
} from 'lucide-react'
import SectionLayout from '../components/SectionLayout'

const knowledgeAreas = [
  {
    title: 'Git fundamentals',
    description: 'Understand version control, configure Git, work locally and manage your project history.',
    detail: 'Start with the foundations',
    icon: GitBranch,
    tone: 'blue',
    links: [
      { label: 'Introduction to Git and GitHub', path: '/intro' },
      { label: 'Local Git configuration', path: '/setup' },
      { label: 'Working with repositories', path: '/working-locally' },
      { label: 'Git status and changes', path: '/status' },
    ],
  },
  {
    title: 'GitHub collaboration',
    description: 'Learn how developers share work, review changes and contribute safely to repositories.',
    detail: 'Understand the team workflow',
    icon: GitPullRequest,
    tone: 'green',
    links: [
      { label: 'GitHub Flow', path: '/github-flow' },
      { label: 'Branches and collaboration', path: '/branching' },
      { label: 'Pull requests', path: '/pull-requests' },
      { label: 'Merging pull requests', path: '/merge' },
    ],
  },
  {
    title: 'Repository documentation',
    description: 'Create clear project documentation and organise repositories so other developers can understand your work.',
    detail: 'Present projects professionally',
    icon: FileText,
    tone: 'purple',
    links: [
      { label: 'Writing a README', path: '/readme' },
      { label: 'Repository structure', path: '/repo-structure' },
      { label: 'Using .gitignore', path: '/gitignore' },
      { label: 'GitHub Projects', path: '/projects' },
    ],
  },
  {
    title: 'Advanced Git',
    description: 'Explore history management, recovery techniques, merge strategies and release workflows.',
    detail: 'Build confidence with advanced tools',
    icon: Terminal,
    tone: 'orange',
    links: [
      { label: 'Fixing commit mistakes', path: '/fixing-commits' },
      { label: 'Git reset', path: '/git-reset' },
      { label: 'Cherry-picking', path: '/cherry-pick' },
      { label: 'Merge strategies and rebase', path: '/merge-strategies' },
    ],
  },
  {
    title: 'Team standards and automation',
    description: 'Discover repository safeguards, automated checks and practices used in professional development teams.',
    detail: 'Work with confidence',
    icon: ShieldCheck,
    tone: 'cyan',
    links: [
      { label: 'Protected branches and CODEOWNERS', path: '/protected-branches' },
      { label: 'GitHub Actions', path: '/actions' },
      { label: 'Tags and releases', path: '/tags-releases' },
      { label: 'Development best practices', path: '/best-practices' },
    ],
  },
  {
    title: 'Troubleshooting and practice',
    description: 'Find explanations for common problems, then reinforce your understanding with guided exercises.',
    detail: 'Apply what you have learned',
    icon: Wrench,
    tone: 'yellow',
    links: [
      { label: 'Common Git mistakes', path: '/mistakes' },
      { label: 'Merge conflicts', path: '/conflicts' },
      { label: 'Helpful Git commands', path: '/helpful-commands' },
      { label: 'Branch simulator', path: '/practice/branch-simulator' },
    ],
  },
]

const quickLinks = [
  { label: 'GitHub Flow', description: 'The everyday development workflow', path: '/github-flow', icon: Workflow },
  { label: 'Commit messages', description: 'Write useful, consistent commits', path: '/commit-messages', icon: GitCommitHorizontal },
  { label: 'README guide', description: 'Document a project clearly', path: '/readme', icon: BookOpen },
  { label: 'Reference appendix', description: 'Commands and supporting material', path: '/appendix', icon: BookMarked },
]

const toneClasses: Record<string, string> = {
  blue: 'bg-blue-400/10 text-blue-300 border-blue-400/20',
  green: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  purple: 'bg-purple-400/10 text-purple-300 border-purple-400/20',
  orange: 'bg-orange-400/10 text-orange-300 border-orange-400/20',
  cyan: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/20',
  yellow: 'bg-yellow-400/10 text-yellow-300 border-yellow-400/20',
}

export default function Home() {
  return (
    <SectionLayout
      title="GitHub Knowledge Hub"
      subtitle="A practical reference for learning Git, using GitHub and building better development workflows."
      eyebrow="ITOL · Developer Resources"
      fullWidth
    >
      <div className="mx-auto max-w-7xl space-y-10 pb-12">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="relative overflow-hidden rounded-2xl border border-[var(--color-github-border)] bg-gradient-to-br from-[#172333] via-[#121d2b] to-[#101820] p-7 sm:p-10"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1.5 text-xs font-medium text-blue-200">
              <BookMarked size={14} />
              A central library for Git and GitHub
            </div>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Find the knowledge you need to build with confidence.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Browse clear explanations, practical examples, command references and guided exercises.
              Whether you are setting up your first repository or reviewing a team workflow, start with a topic below.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/intro" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
                Explore the fundamentals <ArrowRight size={16} />
              </Link>
              <Link to="/ready-for-class" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/5">
                Getting started
              </Link>
            </div>
          </div>
        </motion.section>

        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-github-blue)]">Browse the library</p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight">Knowledge areas</h3>
              <p className="mt-1 text-sm text-[var(--color-github-muted)]">Explore a subject or jump straight to a specific guide.</p>
            </div>
            <span className="text-xs text-[var(--color-github-muted)]">6 topic collections</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {knowledgeAreas.map((area, index) => (
              <motion.article
                key={area.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                className="lesson-card flex flex-col p-5"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${toneClasses[area.tone]}`}>
                    <area.icon size={19} />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-github-muted)]">{area.detail}</span>
                </div>
                <h4 className="text-base font-semibold">{area.title}</h4>
                <p className="mt-2 min-h-[3rem] text-sm leading-6 text-[var(--color-github-muted)]">{area.description}</p>
                <div className="mt-5 border-t border-[var(--color-github-border)] pt-3">
                  <ul className="space-y-1.5">
                    {area.links.map((item) => (
                      <li key={item.path}>
                        <Link to={item.path} className="group flex items-center justify-between gap-3 rounded-md py-1.5 text-sm text-[var(--color-github-text)] transition hover:text-[var(--color-github-blue)]">
                          <span>{item.label}</span>
                          <ArrowRight size={14} className="shrink-0 text-[var(--color-github-muted)] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="lesson-card p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <Search size={17} className="text-[var(--color-github-blue)]" />
              <h3 className="text-base font-semibold">Find a topic quickly</h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-[var(--color-github-muted)]">
              Use the search field in the left navigation to find lessons, commands and reference pages.
              Search by a keyword such as <span className="inline-code">branch</span>, <span className="inline-code">commit</span> or <span className="inline-code">README</span>.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Branching', 'Pull requests', 'Merge conflicts', 'GitHub Actions'].map((term) => (
                <span key={term} className="rounded-full border border-[var(--color-github-border)] px-3 py-1.5 text-xs text-[var(--color-github-muted)]">{term}</span>
              ))}
            </div>
          </div>

          <div className="lesson-card p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <CircleHelp size={17} className="text-emerald-300" />
              <h3 className="text-base font-semibold">Learning and practice</h3>
            </div>
            <p className="text-sm leading-6 text-[var(--color-github-muted)]">
              Use the practice activities to reinforce concepts. The terminal is simulated for learning and does not run commands on your computer or modify a real repository.
            </p>
            <Link to="/practice/branch-simulator" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-github-blue)] hover:underline">
              Open practice activities <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        <section>
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-github-blue)]">Frequently used</p>
            <h3 className="mt-1 text-lg font-semibold">Quick references</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {quickLinks.map((item) => (
              <Link key={item.path} to={item.path} className="lesson-card group flex items-center gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-github-dark)] text-[var(--color-github-muted)] group-hover:text-[var(--color-github-blue)]">
                  <item.icon size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="mt-0.5 block text-xs text-[var(--color-github-muted)]">{item.description}</span>
                </span>
                <ArrowRight size={14} className="shrink-0 text-[var(--color-github-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-github-blue)]" />
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[var(--color-github-border)] bg-[var(--color-github-surface)] p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold">A resource for mentoring sessions</h3>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--color-github-muted)]">
                Use these materials as a shared reference during lessons, project reviews and independent study.
                Work through topics in order or use the navigation search to answer a specific question.
              </p>
            </div>
            <Link to="/ready-for-class" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--color-github-blue)] hover:underline">
              View the setup checklist <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </div>
    </SectionLayout>
  )
}
