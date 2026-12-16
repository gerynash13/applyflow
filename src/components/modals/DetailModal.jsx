
import { X } from 'lucide-react'
import { STATUSES, formatDate, getInitials } from '../../constants'

export default function DetailModal({
  job,
  onClose,
  onStatusChange,
}) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="modal detail-modal"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-heading">
          <div className="detail-company">
            <div
              className="company-logo large"
              style={{ '--company-color': job.color }}
            >
              {getInitials(job.company)}
            </div>

            <div>
              <span className="eyebrow">APPLICATION DETAILS</span>
              <h2>{job.company}</h2>
              <p>{job.position}</p>
            </div>
          </div>

          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <div className="detail-grid">
          <div>
            <span>STATUS</span>
            <select
              value={job.status}
              onChange={(e) => onStatusChange(job.id, e.target.value)}
            >
              {STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>

          <div>
            <span>LOCATION</span>
            <strong>{job.location || 'Not specified'}</strong>
          </div>

          <div>
            <span>SALARY RANGE</span>
            <strong>{job.salary || 'Not specified'}</strong>
          </div>

          <div>
            <span>APPLIED</span>
            <strong>{formatDate(job.appliedDate)}</strong>
          </div>

          <div>
            <span>FOLLOW UP</span>
            <strong>{formatDate(job.followUpDate)}</strong>
          </div>
        </div>

        <div className="notes-panel">
          <span>NOTES</span>
          <p>{job.notes || 'No notes added yet.'}</p>
        </div>

        <div className="modal-actions">
          <button className="button-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </section>
    </div>
  )
}
