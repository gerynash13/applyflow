
import { Filter, Search } from 'lucide-react'
import JobRow from '../components/applications/JobRow'
import { STATUSES } from '../constants'

export default function ApplicationsPage({
  jobs,
  filteredJobs,
  filter,
  setFilter,
  onSelectJob,
}) {
  return (
    <section className="panel all-applications">
      <div className="panel-heading">
        <div>
          <h2>All applications</h2>
          <p>{jobs.length} opportunities in your workspace.</p>
        </div>

        <div className="filter-control">
          <Filter size={15} />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All statuses</option>

            {STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-header">
        <span>COMPANY / POSITION</span>
        <span>LOCATION</span>
        <span>STATUS</span>
        <span>APPLIED</span>
        <span />
      </div>

      <div className="job-list">
        {filteredJobs.map((job) => (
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
            <span>Try another filter or add an application.</span>
          </div>
        )}
      </div>
    </section>
  )
}
