import { useState } from 'react'
import styles from './AddWorkoutModal.module.css'

const API = import.meta.env.VITE_API_URL

function AddWorkoutModal({ onClose, onAdded }) {
  const [name, setName] = useState('')
  const [workoutType, setWorkoutType] = useState('')
  const [workoutDate, setWorkoutDate] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const token = localStorage.getItem('token')

  async function handleSubmit() {
    setError('')

    if (!name || !workoutType || !workoutDate) {
      setError('All fields are required')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API}/workouts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          workout_type: workoutType,
          workout_date: workoutDate,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.detail || 'Failed to create workout')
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
        <h2 className={styles.title}>Add Workout</h2>

        {error && <p className={styles.error}>{error}</p>}

        <label className={styles.label}>Workout Name</label>
        <input
          className={styles.input}
          type="text"
          placeholder="e.g. Leg Day"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <label className={styles.label}>Type</label>
        <input
          className={styles.input}
          type="text"
          placeholder="e.g. strength, cardio, mobility"
          value={workoutType}
          onChange={e => setWorkoutType(e.target.value)}
        />

        <label className={styles.label}>Date</label>
        <input
          className={styles.input}
          type="date"
          value={workoutDate}
          onChange={e => setWorkoutDate(e.target.value)}
        />

        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button className={styles.submitBtn} onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving...' : 'Save Workout'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddWorkoutModal