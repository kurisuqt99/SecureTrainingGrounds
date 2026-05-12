import { useState } from 'react'
import styles from './AddThreatModal.module.css'

const API = import.meta.env.VITE_API_URL

const STRIDE_OPTIONS = [
  'SPOOFING',
  'TAMPERING',
  'REPUDIATION',
  'INFO_DISCLOSURE',
  'DOS',
  'EOP',
]

function AddThreatModal({ workoutId, onClose, onAdded }) {
  const [strideCategory, setStrideCategory] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const token = localStorage.getItem('token')

  async function handleSubmit() {
    setError('')

    if (!strideCategory || !description) {
      setError('All fields are required')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API}/workouts/${workoutId}/threats`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          stride_category: strideCategory,
          description,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.detail || 'Failed to add threat')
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
        <h2 className={styles.title}>Add Threat</h2>

        {error && <p className={styles.error}>{error}</p>}

        <label className={styles.label}>STRIDE Category</label>
        <select
          className={styles.input}
          value={strideCategory}
          onChange={e => setStrideCategory(e.target.value)}
        >
          <option value="">Select a category</option>
          {STRIDE_OPTIONS.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <label className={styles.label}>Description</label>
        <textarea
          className={styles.textarea}
          placeholder="Describe the threat..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={3}
        />

        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button className={styles.submitBtn} onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving...' : 'Save Threat'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddThreatModal