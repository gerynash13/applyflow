import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BriefcaseBusiness,
  CalendarDays, Check, ChevronDown, CircleHelp, Clock3, Command,
  FileText, Filter, LayoutDashboard, LogOut, MoreHorizontal, Plus,
  Search, Settings, Sparkles, Target, TrendingUp, X, MapPin,
  Building2, CalendarCheck2, CircleDot, Menu
} from 'lucide-react'
import { initialJobs } from './data/initialJobs'

const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected']
const statusClass = (status) => status.toLowerCase()

function formatDate(value) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(`${value}T00:00:00`))
}

function getInitials(name) {
  return name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase()
}

function Sidebar({ active, setActive, mobileOpen, setMobileOpen }) {
  const nav = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Applications', icon: BriefcaseBusiness, count: '05' },
    { label: 'Calendar', icon: CalendarDays },
    { label: 'Documents', icon: FileText },
  ]
  return (
    <>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Activity size={19} strokeWidth={2.6} /></div>
          <span>apply<span className="brand-light">flow</span></span>
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">G</div>
          <div className="workspace-copy"><strong>Personal workspace</strong><span>Free plan</span></div>
          <ChevronDown size={15} className="muted-icon"/>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav">
          {nav.map(({ label, icon: Icon, count }) => (
            <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => { setActive(label); setMobileOpen(false) }}>
              <Icon size={17}/><span>{label}</span>{count && <small>{count}</small>}
            </button>
          ))}
        </nav>
        <div className="nav-label tools-label">PREFERENCES</div>
        <nav className="main-nav">
          <button className="nav-item" onClick={() => setActive('Settings')}><Settings size={17}/><span>Settings</span></button>
          <button className="nav-item" onClick={() => setActive('Help & support')}><CircleHelp size={17}/><span>Help & support</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Sparkles size={16}/></div>
            <strong>Make your next move.</strong>
            <p>Keep every opportunity moving forward.</p>
            <button onClick={() => setActive('Applications')}>Explore workspace <ArrowUpRight size={14}/></button>
          </div>
          <button className="profile-row">
            <div className="profile-avatar">GT</div>
            <div className="profile-copy"><strong>Gerard T.</strong><span>Personal account</span></div>
            <MoreHorizontal size={18} className="muted-icon"/>
          </button>
        </div>
      </aside>
    </>
  )
}

function StatCard({ title, value, note, trend, icon: Icon, accent }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${accent}`}><Icon size={17}/></div>
      </div>
      <div className="stat-value-row"><strong>{value}</strong>{trend && <span className="trend"><ArrowUpRight size={13}/>{trend}</span>}</div>
      <p>{note}</p>
    </article>
  )
}

function StatusChart({ jobs }) {
  const counts = STATUSES.map(status => ({ status, count: jobs.filter(job => job.status === status).length }))
  const max = Math.max(1, ...counts.map(item => item.count))
  const colors = { Wishlist: '#8b7cf6', Applied: '#4d9cf5', Interview: '#e6a04b', Offer: '#36b8a0', Rejected: '#d87992' }
  return (
    <div className="chart-content">
      <div className="chart-total"><strong>{jobs.length}</strong><span>total applications</span></div>
      <div className="bar-chart" role="img" aria-label="Applications by status">
        {counts.map(item => (
          <div className="bar-group" key={item.status}>
            <div className="bar-track"><div className="bar-fill" style={{ height: `${(item.count / max) * 100}%`, background: colors[item.status] }} /></div>
            <strong>{item.count}</strong>
            <span>{item.status}</span>
          </div>
        ))}
      </div>
      <div className="chart-legend">
        {counts.map(item => <span key={item.status}><i style={{ background: colors[item.status] }}/>{item.status}</span>)}
      </div>
    </div>
  )
}

function JobRow({ job, onSelect }) {
  return (
    <button className="job-row" onClick={() => onSelect(job)}>
      <div className="company-logo" style={{ '--company-color': job.color }}>{getInitials(job.company)}</div>
      <div className="job-main"><strong>{job.company}</strong><span>{job.position}</span></div>
      <div className="job-location"><MapPin size={13}/>{job.location}</div>
      <div className={`status-pill ${statusClass(job.status)}`}><i/>{job.status}</div>
      <div className="job-date">{formatDate(job.appliedDate)}</div>
      <MoreHorizontal size={17} className="row-more"/>
    </button>
  )
}

function AddJobModal({ onClose, onSave }) {
  const [form, setForm] = useState({ company: '', position: '', location: '', salary: '', status: 'Wishlist', appliedDate: new Date().toISOString().slice(0, 10), followUpDate: '', notes: '' })
  const [error, setError] = useState('')
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }))
  function submit(event) {
    event.preventDefault()
    if (!form.company.trim() || !form.position.trim()) {
      setError('Company and position are required.')
      return
    }
    onSave({ ...form, id: `job-${Date.now()}`, company: form.company.trim(), position: form.position.trim(), color: ['#8b7cf6', '#36b8a0', '#e6a04b', '#4d9cf5', '#d87992'][Math.floor(Math.random() * 5)] })
  }
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="modal" onMouseDown={event => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading"><div><span className="eyebrow">NEW OPPORTUNITY</span><h2 id="modal-title">Add application</h2><p>Save the details so you can keep the process moving.</p></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <label>Company name *<input autoFocus value={form.company} onChange={e => update('company', e.target.value)} placeholder="e.g. Acme Inc."/></label>
            <label>Position title *<input value={form.position} onChange={e => update('position', e.target.value)} placeholder="e.g. Backend Engineer"/></label>
            <label>Location<input value={form.location} onChange={e => update('location', e.target.value)} placeholder="e.g. Osaka · Hybrid"/></label>
            <label>Salary range<input value={form.salary} onChange={e => update('salary', e.target.value)} placeholder="e.g. ¥4.0M–¥5.5M"/></label>
            <label>Status<select value={form.status} onChange={e => update('status', e.target.value)}>{STATUSES.map(status => <option key={status}>{status}</option>)}</select></label>
            <label>Applied date<input type="date" value={form.appliedDate} onChange={e => update('appliedDate', e.target.value)}/></label>
            <label>Follow-up date<input type="date" value={form.followUpDate} onChange={e => update('followUpDate', e.target.value)}/></label>
            <label className="full-field">Notes<textarea rows="3" value={form.notes} onChange={e => update('notes', e.target.value)} placeholder="Interview details, contact person, next steps..."/></label>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="modal-actions"><button type="button" className="button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button-primary"><Plus size={16}/> Add application</button></div>
        </form>
      </section>
    </div>
  )
}

function DetailModal({ job, onClose, onStatusChange }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="modal detail-modal" onMouseDown={event => event.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-heading"><div className="detail-company"><div className="company-logo large" style={{ '--company-color': job.color }}>{getInitials(job.company)}</div><div><span className="eyebrow">APPLICATION DETAILS</span><h2>{job.company}</h2><p>{job.position}</p></div></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
        <div className="detail-grid">
          <div><span>STATUS</span><select value={job.status} onChange={e => onStatusChange(job.id, e.target.value)}>{STATUSES.map(status => <option key={status}>{status}</option>)}</select></div>
          <div><span>LOCATION</span><strong>{job.location || 'Not specified'}</strong></div>
          <div><span>SALARY RANGE</span><strong>{job.salary || 'Not specified'}</strong></div>
          <div><span>APPLIED</span><strong>{formatDate(job.appliedDate)}</strong></div>
          <div><span>FOLLOW UP</span><strong>{formatDate(job.followUpDate)}</strong></div>
        </div>
        <div className="notes-panel"><span>NOTES</span><p>{job.notes || 'No notes added yet.'}</p></div>
        <div className="modal-actions"><button className="button-secondary" onClick={onClose}>Close</button></div>
      </section>
    </div>
  )
}

export default function App() {
  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('applyflow-jobs')
      return saved ? JSON.parse(saved) : initialJobs
    } catch { return initialJobs }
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
    const next = jobs.map(job => job.id === id ? { ...job, status } : job)
    commit(next)
    setSelectedJob(current => current ? { ...current, status } : current)
  }

  const filteredJobs = useMemo(() => jobs.filter(job => {
    const matchesQuery = `${job.company} ${job.position} ${job.location}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (filter === 'All statuses' || job.status === filter)
  }), [jobs, query, filter])

  const activeCount = jobs.filter(job => ['Applied', 'Interview'].includes(job.status)).length
  const interviews = jobs.filter(job => job.status === 'Interview').length
  const offers = jobs.filter(job => job.status === 'Offer').length
  const followUps = jobs.filter(job => job.followUpDate && new Date(`${job.followUpDate}T23:59:59`) >= new Date()).length

  const upcoming = jobs.filter(job => job.followUpDate).sort((a, b) => a.followUpDate.localeCompare(b.followUpDate)).slice(0, 3)
  const pageTitle = active === 'Overview' ? 'Good afternoon, Gerard' : active
  const pageSubtitle = active === 'Overview' ? "Here's what's happening with your job search today." : 'Keep your job search organized and moving forward.'

  return (
    <div className="app-shell">
      <Sidebar active={active} setActive={setActive} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/>
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button menu-trigger" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div></div>
          <div className="topbar-actions">
            <div className="search-box"><Search size={16}/><input placeholder="Search anything..." value={query} onChange={e => setQuery(e.target.value)}/><kbd>⌘ K</kbd></div>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button>
            <div className="topbar-avatar">GT</div>
          </div>
        </header>
        <div className="page-container">
          <section className="page-heading">
            <div><div className="date-line"><CalendarDays size={14}/> WEDNESDAY, DECEMBER 16, 2026</div><h1>{pageTitle}<span className="wave">✦</span></h1><p>{pageSubtitle}</p></div>
            <button className="button-primary add-button" onClick={() => setShowAdd(true)}><Plus size={17}/> Add application</button>
          </section>

          {active === 'Overview' ? (
            <>
              <section className="stats-grid">
                <StatCard title="Total applications" value={jobs.length.toString().padStart(2, '0')} note="Across all application stages" trend="+2 this month" icon={BriefcaseBusiness} accent="purple"/>
                <StatCard title="In progress" value={activeCount.toString().padStart(2, '0')} note="Applied and interview stages" icon={Activity} accent="blue"/>
                <StatCard title="Interviews" value={interviews.toString().padStart(2, '0')} note="Conversations in progress" icon={CalendarCheck2} accent="orange"/>
                <StatCard title="Offers received" value={offers.toString().padStart(2, '0')} note="Time to celebrate" icon={Target} accent="green"/>
              </section>

              <section className="dashboard-grid">
                <article className="panel pipeline-panel">
                  <div className="panel-heading"><div><h2>Application pipeline</h2><p>Track your progress across every stage.</p></div><button className="subtle-select">This month <ChevronDown size={14}/></button></div>
                  <StatusChart jobs={jobs}/>
                </article>
                <article className="panel focus-panel">
                  <div className="panel-heading"><div><h2>Search snapshot</h2><p>A quick look at your momentum.</p></div><div className="panel-icon"><TrendingUp size={17}/></div></div>
                  <div className="snapshot-highlight"><div className="snapshot-number">{jobs.length ? Math.round((offers / jobs.length) * 100) : 0}%</div><div><strong>Offer rate</strong><span>Offers compared to all applications</span></div></div>
                  <div className="snapshot-divider"/>
                  <div className="snapshot-row"><span><span className="snapshot-dot blue-dot"/>Active applications</span><strong>{activeCount}</strong></div>
                  <div className="snapshot-row"><span><span className="snapshot-dot orange-dot"/>Follow-ups scheduled</span><strong>{followUps}</strong></div>
                  <div className="snapshot-row"><span><span className="snapshot-dot green-dot"/>Offers received</span><strong>{offers}</strong></div>
                  <div className="snapshot-foot"><Sparkles size={14}/> Small steps add up. Keep going!</div>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="panel applications-panel">
                  <div className="panel-heading applications-heading"><div><h2>Recent applications</h2><p>Your latest opportunities and updates.</p></div><button className="text-button" onClick={() => setActive('Applications')}>View all <ArrowUpRight size={14}/></button></div>
                  <div className="table-header"><span>COMPANY / POSITION</span><span>LOCATION</span><span>STATUS</span><span>APPLIED</span><span/></div>
                  <div className="job-list">
                    {filteredJobs.slice(0, 5).map(job => <JobRow key={job.id} job={job} onSelect={setSelectedJob}/>)}
                    {filteredJobs.length === 0 && <div className="empty-state"><Search size={22}/><strong>No applications found</strong><span>Try changing your search or add a new application.</span></div>}
                  </div>
                </article>
                <article className="panel followup-panel">
                  <div className="panel-heading"><div><h2>Upcoming follow-ups</h2><p>Don't let a good opportunity go cold.</p></div><div className="panel-icon"><Clock3 size={17}/></div></div>
                  <div className="followup-list">
                    {upcoming.map(job => <div className="followup-item" key={job.id}><div className="followup-date"><strong>{new Date(`${job.followUpDate}T00:00:00`).getDate()}</strong><span>{new Date(`${job.followUpDate}T00:00:00`).toLocaleDateString('en', { month: 'short' })}</span></div><div className="followup-copy"><strong>{job.company}</strong><span>{job.position}</span></div><button className="icon-button tiny" onClick={() => setSelectedJob(job)} aria-label={`View ${job.company}`}><ArrowUpRight size={15}/></button></div>)}
                    {upcoming.length === 0 && <div className="empty-followups">No follow-ups scheduled yet.</div>}
                  </div>
                  <button className="followup-link" onClick={() => setActive('Applications')}>Manage applications <ArrowUpRight size={14}/></button>
                </article>
              </section>
            </>
          ) : active === 'Applications' ? (
            <section className="panel all-applications">
              <div className="panel-heading"><div><h2>All applications</h2><p>{jobs.length} opportunities in your workspace.</p></div><div className="filter-control"><Filter size={15}/><select value={filter} onChange={e => setFilter(e.target.value)}><option>All statuses</option>{STATUSES.map(status => <option key={status}>{status}</option>)}</select></div></div>
              <div className="table-header"><span>COMPANY / POSITION</span><span>LOCATION</span><span>STATUS</span><span>APPLIED</span><span/></div>
              <div className="job-list">{filteredJobs.map(job => <JobRow key={job.id} job={job} onSelect={setSelectedJob}/>)}{filteredJobs.length === 0 && <div className="empty-state"><Search size={22}/><strong>No applications found</strong><span>Try another filter or add an application.</span></div>}</div>
            </section>
          ) : (
            <section className="panel placeholder-panel"><div className="placeholder-icon"><Sparkles size={23}/></div><h2>{active}</h2><p>This section is planned for a future ApplyFlow update. Your dashboard and application tracker are ready to use.</p><button className="button-secondary" onClick={() => setActive('Overview')}>Back to overview</button></section>
          )}
          <footer className="footer"><span>© 2026 ApplyFlow</span><span>Made for the next chapter <span className="footer-heart">✦</span></span><span>All changes saved locally</span></footer>
        </div>
      </main>
      {showAdd && <AddJobModal onClose={() => setShowAdd(false)} onSave={addJob}/>}
      {selectedJob && <DetailModal job={selectedJob} onClose={() => setSelectedJob(null)} onStatusChange={changeStatus}/>}
    </div>
  )
}
