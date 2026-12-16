
import {
  Activity,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarCheck2,
  Clock3,
  Sparkles,
  Target,
  TrendingUp,
  ChevronDown,
  Search,
} from 'lucide-react'

import StatCard from '../components/dashboard/StatCard'
import StatusChart from '../components/dashboard/StatusChart'
import JobRow from '../components/applications/JobRow'

export default function DashboardPage({
  jobs,
  activeCount,
  interviews,
  offers,
  followUps,
  upcoming,
  filteredJobs,
  onSelectJob,
  onNavigate,
}) {
  return (
    <>
      <section className="stats-grid">
        <StatCard
          title="Total applications"
          value={jobs.length.toString().padStart(2, '0')}
          note="Across all application stages"
          trend="+2 this month"
          icon={BriefcaseBusiness}
          accent="purple"
        />

        <StatCard
          title="In progress"
          value={activeCount.toString().padStart(2, '0')}
          note="Applied and interview stages"
          icon={Activity}
          accent="blue"
        />

        <StatCard
          title="Interviews"
          value={interviews.toString().padStart(2, '0')}
          note="Conversations in progress"
          icon={CalendarCheck2}
          accent="orange"
        />

        <StatCard
          title="Offers received"
          value={offers.toString().padStart(2, '0')}
          note="Time to celebrate"
          icon={Target}
          accent="green"
        />
      </section>

      <section className="dashboard-grid">
        <article className="panel pipeline-panel">
          <div className="panel-heading">
            <div>
              <h2>Application pipeline</h2>
              <p>Track your progress across every stage.</p>
            </div>

            <button className="subtle-select">
              This month <ChevronDown size={14} />
            </button>
          </div>

          <StatusChart jobs={jobs} />
        </article>

        <article className="panel focus-panel">
          <div className="panel-heading">
            <div>
              <h2>Search snapshot</h2>
              <p>A quick look at your momentum.</p>
            </div>

            <div className="panel-icon">
              <TrendingUp size={17} />
            </div>
          </div>

          <div className="snapshot-highlight">
            <div className="snapshot-number">
              {jobs.length
                ? Math.round((offers / jobs.length) * 100)
                : 0}%
            </div>

            <div>
              <strong>Offer rate</strong>
              <span>Offers compared to all applications</span>
            </div>
          </div>

          <div className="snapshot-divider" />

          <div className="snapshot-row">
            <span>
              <span className="snapshot-dot blue-dot" />
              Active applications
            </span>
            <strong>{activeCount}</strong>
          </div>

          <div className="snapshot-row">
            <span>
              <span className="snapshot-dot orange-dot" />
              Follow-ups scheduled
            </span>
            <strong>{followUps}</strong>
          </div>

          <div className="snapshot-row">
            <span>
              <span className="snapshot-dot green-dot" />
              Offers received
            </span>
            <strong>{offers}</strong>
          </div>

          <div className="snapshot-foot">
            <Sparkles size={14} />
            Small steps add up. Keep going!
          </div>
        </article>
      </section>

      <section className="bottom-grid">
        <article className="panel applications-panel">
          <div className="panel-heading applications-heading">
            <div>
              <h2>Recent applications</h2>
              <p>Your latest opportunities and updates.</p>
            </div>

            <button
              className="text-button"
              onClick={() => onNavigate('Applications')}
            >
              View all <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="table-header">
            <span>COMPANY / POSITION</span>
            <span>LOCATION</span>
            <span>STATUS</span>
            <span>APPLIED</span>
            <span />
          </div>

          <div className="job-list">
            {filteredJobs.slice(0, 5).map((job) => (
              <JobRow
                key={job.id}
                job={job}
                onSelect={onSelectJob}
              />
            ))}

            {filteredJobs.length === 0 && (
              <div className="empty-state">
                <Search size={22} />
                <strong>No applications found</strong>
                <span>
                  Try changing your search or add a new application.
                </span>
              </div>
            )}
          </div>
        </article>

        <article className="panel followup-panel">
          <div className="panel-heading">
            <div>
              <h2>Upcoming follow-ups</h2>
              <p>Don't let a good opportunity go cold.</p>
            </div>

            <div className="panel-icon">
              <Clock3 size={17} />
            </div>
          </div>

          <div className="followup-list">
            {upcoming.map((job) => (
              <div className="followup-item" key={job.id}>
                <div className="followup-date">
                  <strong>
                    {new Date(`${job.followUpDate}T00:00:00`).getDate()}
                  </strong>

                  <span>
                    {new Date(
                      `${job.followUpDate}T00:00:00`
                    ).toLocaleDateString('en', { month: 'short' })}
                  </span>
                </div>

                <div className="followup-copy">
                  <strong>{job.company}</strong>
                  <span>{job.position}</span>
                </div>

                <button
                  className="icon-button tiny"
                  onClick={() => onSelectJob(job)}
                  aria-label={`View ${job.company}`}
                >
                  <ArrowUpRight size={15} />
                </button>
              </div>
            ))}

            {upcoming.length === 0 && (
              <div className="empty-followups">
                No follow-ups scheduled yet.
              </div>
            )}
          </div>

          <button
            className="followup-link"
            onClick={() => onNavigate('Applications')}
          >
            Manage applications <ArrowUpRight size={14} />
          </button>
        </article>
      </section>
    </>
  )
}
