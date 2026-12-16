import { useMemo, useState } from 'react'
import {
  Bell,
  CalendarDays,
  Menu,
  Plus,
  Search,
} from 'lucide-react'

import { initialJobs } from './data/initialJobs'
import Sidebar from './components/layout/Sidebar'
import AddJobModal from './components/modals/AddJobModal'
import DetailModal from './components/modals/DetailModal'

import DashboardPage from './pages/DashboardPage'
import ApplicationsPage from './pages/ApplicationsPage'
import PlaceholderPage from './pages/PlaceholderPage'

export default function App() {
  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('applyflow-jobs')
      return saved ? JSON.parse(saved) : initialJobs
    } catch {
      return initialJobs
    }
  })

  const [active, setActive] = useState('Overview')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All statuses')
  const [showAdd, setShowAdd] = useState(false)
  const [selectedJob, setSelectedJob] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  function commit(next) {
    setJobs(next)
    localStorage.setItem('applyflow-jobs', JSON.stringify(next))
  }

  function addJob(job) {
    commit([job, ...jobs])
    setShowAdd(false)
  }

  function changeStatus(id, status) {
    const next = jobs.map((job) =>
      job.id === id ? { ...job, status } : job
    )

    commit(next)

    setSelectedJob((current) =>
      current ? { ...current, status } : current
    )
  }

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesQuery =
        `${job.company} ${job.position} ${job.location}`
          .toLowerCase()
          .includes(query.toLowerCase())

      return (
        matchesQuery &&
        (filter === 'All statuses' || job.status === filter)
      )
    })
  }, [jobs, query, filter])

  const activeCount = jobs.filter((job) =>
    ['Applied', 'Interview'].includes(job.status)
  ).length

  const interviews = jobs.filter(
    (job) => job.status === 'Interview'
  ).length

  const offers = jobs.filter(
    (job) => job.status === 'Offer'
  ).length

  const followUps = jobs.filter(
    (job) =>
      job.followUpDate &&
      new Date(`${job.followUpDate}T23:59:59`) >= new Date()
  ).length

  const upcoming = jobs
    .filter((job) => job.followUpDate)
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate))
    .slice(0, 3)

  const pageTitle =
    active === 'Overview' ? 'Good afternoon, Gerard' : active

  const pageSubtitle =
    active === 'Overview'
      ? "Here's what's happening with your job search today."
      : 'Keep your job search organized and moving forward.'

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={setActive}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button menu-trigger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="breadcrumb">
              Workspace <span>/</span> <strong>{active}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <Search size={16} />

              <input
                placeholder="Search anything..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <kbd>⌘ K</kbd>
            </div>

            <button
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <i />
            </button>

            <div className="topbar-avatar">GT</div>
          </div>
        </header>

        <div className="page-container">
          <section className="page-heading">
            <div>
              <div className="date-line">
                <CalendarDays size={14} />
                WEDNESDAY, DECEMBER 16, 2026
              </div>

              <h1>
                {pageTitle}
                <span className="wave">✦</span>
              </h1>

              <p>{pageSubtitle}</p>
            </div>

            <button
              className="button-primary add-button"
              onClick={() => setShowAdd(true)}
            >
              <Plus size={17} />
              Add application
            </button>
          </section>

          {active === 'Overview' && (
            <DashboardPage
              jobs={jobs}
              activeCount={activeCount}
              interviews={interviews}
              offers={offers}
              followUps={followUps}
              upcoming={upcoming}
              filteredJobs={filteredJobs}
              onSelectJob={setSelectedJob}
              onNavigate={setActive}
            />
          )}

          {active === 'Applications' && (
            <ApplicationsPage
              jobs={jobs}
              filteredJobs={filteredJobs}
              filter={filter}
              setFilter={setFilter}
              onSelectJob={setSelectedJob}
            />
          )}

          {!['Overview', 'Applications'].includes(active) && (
            <PlaceholderPage
              title={active}
              onBack={() => setActive('Overview')}
            />
          )}

          <footer className="footer">
            <span>© 2026 ApplyFlow</span>
            <span>
              Made for the next chapter <span className="footer-heart">✦</span>
            </span>
            <span>All changes saved locally</span>
          </footer>
        </div>
      </main>

      {showAdd && (
        <AddJobModal
          onClose={() => setShowAdd(false)}
          onSave={addJob}
        />
      )}

      {selectedJob && (
        <DetailModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onStatusChange={changeStatus}
        />
      )}
    </div>
  )
}
