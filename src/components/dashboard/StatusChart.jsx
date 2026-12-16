
import { STATUSES } from '../../constants'

const colors = {
  Wishlist: '#8b7cf6',
  Applied: '#4d9cf5',
  Interview: '#e6a04b',
  Offer: '#36b8a0',
  Rejected: '#d87992',
}

export default function StatusChart({ jobs }) {
  const counts = STATUSES.map((status) => ({
    status,
    count: jobs.filter((job) => job.status === status).length,
  }))

  const max = Math.max(1, ...counts.map((item) => item.count))

  return (
    <div className="chart-content">
      <div className="chart-total">
        <strong>{jobs.length}</strong>
        <span>total applications</span>
      </div>

      <div className="bar-chart" role="img" aria-label="Applications by status">
        {counts.map((item) => (
          <div className="bar-group" key={item.status}>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  height: `${(item.count / max) * 100}%`,
                  background: colors[item.status],
                }}
              />
            </div>

            <strong>{item.count}</strong>
            <span>{item.status}</span>
          </div>
        ))}
      </div>

      <div className="chart-legend">
        {counts.map((item) => (
          <span key={item.status}>
            <i style={{ background: colors[item.status] }} />
            {item.status}
          </span>
        ))}
      </div>
    </div>
  )
}
