
import { MapPin, MoreHorizontal } from 'lucide-react'
import { formatDate, getInitials, statusClass } from '../../constants'

export default function JobRow({ job, onSelect }) {
  return (
    <button className="job-row" onClick={() => onSelect(job)}>
      <div
        className="company-logo"
        style={{ '--company-color': job.color }}
      >
        {getInitials(job.company)}
      </div>

      <div className="job-main">
        <strong>{job.company}</strong>
        <span>{job.position}</span>
      </div>

      <div className="job-location">
        <MapPin size={13} />
        {job.location}
      </div>

      <div className={`status-pill ${statusClass(job.status)}`}>
        <i />
        {job.status}
      </div>

      <div className="job-date">
        {formatDate(job.appliedDate)}
      </div>

      <MoreHorizontal size={17} className="row-more" />
    </button>
  )
}