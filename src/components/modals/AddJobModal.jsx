
import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { STATUSES } from '../../constants'

const COLORS = [
  '#8b7cf6',
  '#36b8a0',
  '#e6a04b',
  '#4d9cf5',
  '#d87992',
]

export default function AddJobModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    company: '',
    position: '',
    location: '',
    salary: '',
    status: 'Wishlist',
    appliedDate: new Date().toISOString().slice(0, 10),
    followUpDate: '',
    notes: '',
  })

  const [error, setError] = useState('')

  const update = (key, value) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }))
  }

  function submit(event) {
    event.preventDefault()

    if (!form.company.trim() || !form.position.trim()) {
      setError('Company and position are required.')
      return
    }

    onSave({
      ...form,
      id: `job-${Date.now()}`,
      company: form.company.trim(),
      position: form.position.trim(),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    })
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="modal"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-heading">
          <div>
            <span className="eyebrow">NEW OPPORTUNITY</span>
            <h2 id="modal-title">Add application</h2>
            <p>Save the details so you can keep the process moving.</p>
          </div>

          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="form-grid">
            <label>
              Company name *
              <input
                autoFocus
                value={form.company}
                onChange={(e) => update('company', e.target.value)}
                placeholder="e.g. Acme Inc."
              />
            </label>

            <label>
              Position title *
              <input
                value={form.position}
                onChange={(e) => update('position', e.target.value)}
                placeholder="e.g. Backend Engineer"
              />
            </label>

            <label>
              Location
              <input
                value={form.location}
                onChange={(e) => update('location', e.target.value)}
                placeholder="e.g. Osaka · Hybrid"
              />
            </label>

            <label>
              Salary range
              <input
                value={form.salary}
                onChange={(e) => update('salary', e.target.value)}
                placeholder="e.g. ¥4.0M–¥5.5M"
              />
            </label>

            <label>
              Status
              <select
                value={form.status}
                onChange={(e) => update('status', e.target.value)}
              >
                {STATUSES.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>

            <label>
              Applied date
              <input
                type="date"
                value={form.appliedDate}
                onChange={(e) => update('appliedDate', e.target.value)}
              />
            </label>

            <label>
              Follow-up date
              <input
                type="date"
                value={form.followUpDate}
                onChange={(e) => update('followUpDate', e.target.value)}
              />
            </label>

            <label className="full-field">
              Notes
              <textarea
                rows="3"
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                placeholder="Interview details, contact person, next steps..."
              />
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="button-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="button-primary">
              <Plus size={16} />
              Add application
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
