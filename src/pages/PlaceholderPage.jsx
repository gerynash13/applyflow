
import { Sparkles } from 'lucide-react'

export default function PlaceholderPage({ title, onBack }) {
  return (
    <section className="panel placeholder-panel">
      <div className="placeholder-icon">
        <Sparkles size={23} />
      </div>

      <h2>{title}</h2>

      <p>
        This section is planned for a future ApplyFlow update.
        Your dashboard and application tracker are ready to use.
      </p>

      <button className="button-secondary" onClick={onBack}>
        Back to overview
      </button>
    </section>
  )
}
