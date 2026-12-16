
import {
  Activity,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  FileText,
  LayoutDashboard,
  MoreHorizontal,
  Settings,
  Sparkles,
  X,
} from 'lucide-react'

export default function Sidebar({
  active,
  setActive,
  mobileOpen,
  setMobileOpen,
}) {
  const nav = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Applications', icon: BriefcaseBusiness, count: '05' },
    { label: 'Calendar', icon: CalendarDays },
    { label: 'Documents', icon: FileText },
  ]

  return (
    <>
      {mobileOpen && (
        <button
          className="mobile-scrim"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">
            <Activity size={19} strokeWidth={2.6} />
          </div>

          <span>
            apply<span className="brand-light">flow</span>
          </span>

          <button
            className="icon-button mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">G</div>
          <div className="workspace-copy">
            <strong>Personal workspace</strong>
            <span>Free plan</span>
          </div>
          <ChevronDown size={15} className="muted-icon" />
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="main-nav">
          {nav.map(({ label, icon: Icon, count }) => (
            <button
              key={label}
              className={`nav-item ${active === label ? 'active' : ''}`}
              onClick={() => {
                setActive(label)
                setMobileOpen(false)
              }}
            >
              <Icon size={17} />
              <span>{label}</span>
              {count && <small>{count}</small>}
            </button>
          ))}
        </nav>

        <div className="nav-label tools-label">PREFERENCES</div>

        <nav className="main-nav">
          <button className="nav-item" onClick={() => setActive('Settings')}>
            <Settings size={17} />
            <span>Settings</span>
          </button>

          <button
            className="nav-item"
            onClick={() => setActive('Help & support')}
          >
            <CircleHelp size={17} />
            <span>Help &amp; support</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">
              <Sparkles size={16} />
            </div>

            <strong>Make your next move.</strong>
            <p>Keep every opportunity moving forward.</p>

            <button onClick={() => setActive('Applications')}>
              Explore workspace <ArrowUpRight size={14} />
            </button>
          </div>

          <button className="profile-row">
            <div className="profile-avatar">GT</div>

            <div className="profile-copy">
              <strong>Gerard T.</strong>
              <span>Personal account</span>
            </div>

            <MoreHorizontal size={18} className="muted-icon" />
          </button>
        </div>
      </aside>
    </>
  )
}
