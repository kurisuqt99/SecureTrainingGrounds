import { useState } from 'react'
import styles from './AddMitigationModal.module.css'

const API = import.meta.env.VITE_API_URL

const CONTROL_TYPES = ['Preventive', 'Detective', 'Corrective', 'Deterrent']

function AddMitigationModal({ workoutId, onClose, onAdded }) {
  const [controlType, setControlType] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const token = localStorage.getItem('token')

  async function handleSubmit() {
    setError('')

    if (!controlType || !description) {
      setError('All fields are required')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API}/workouts/${workoutId}/mitigations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          control_type: controlType,
          description,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.detail || 'Failed to add mitigation')
        return
      }

      onAdded(data)
      onClose()
    } catch {
      setError('Could not connect to server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>Add Mitigation</h2>

        {error && <p className={styles.error}>{error}</p>}

        <label className={styles.label}>Control Type</label>
        <select
          className={styles.input}
          value={controlType}
          onChange={e => setControlType(e.target.value)}
        >
          <option value="">Select a control type</option>
          {CONTROL_TYPES.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <label className={styles.label}>Description</label>
        <textarea
          className={styles.textarea}
          placeholder="Describe the mitigation..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={3}
        />

        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button className={styles.submitBtn} onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving...' : 'Save Mitigation'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddMitigationModal