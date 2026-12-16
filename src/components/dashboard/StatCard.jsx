
import { ArrowUpRight } from 'lucide-react'

export default function StatCard({
  title,
  value,
  note,
  trend,
  icon: Icon,
  accent,
}) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${accent}`}>
          <Icon size={17} />
        </div>
      </div>

      <div className="stat-value-row">
        <strong>{value}</strong>

        {trend && (
          <span className="trend">
            <ArrowUpRight size={13} />
            {trend}
          </span>
        )}
      </div>

      <p>{note}</p>
    </article>
  )
}
