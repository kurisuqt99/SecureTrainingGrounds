import { useState, useEffect } from 'react'
import AddWorkoutModal from './AddWorkoutModal'
import styles from './Dashboard.module.css'

const API = import.meta.env.VITE_API_URL

function Dashboard({ onLogout, onSelectWorkout }) {
  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const token = localStorage.getItem('token')

  useEffect(() => {
    fetchWorkouts()
  }, [])

  async function fetchWorkouts() {
    try {
      const res = await fetch(`${API}/workouts`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (!res.ok) {
        setError('Failed to load workouts')
        return
      }
      const data = await res.json()
      setWorkouts(data)
    } catch {
      setError('Could not connect to server')
    } finally {
      setLoading(false)
    }
  }

  function handleAdded(newWorkout) {
    setWorkouts(prev => [newWorkout, ...prev])
  }

  async function handleDelete(e, workoutId) {
    e.stopPropagation()
    setDeletingId(workoutId)
    try {
      const res = await fetch(`${API}/workouts/${workoutId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        setWorkouts(prev => prev.filter(w => w.id !== workoutId))
      } else {
        setError('Failed to delete workout')
      }
    } catch {
      setError('Could not connect to server')
    } finally {
      setDeletingId(null)
    }
  }

  function handleLogout() {
    localStorage.removeItem('token')
    onLogout()
  }

  return (
    <div className={styles.container}>

      <div className={styles.header}>
        <h1 className={styles.title}>🏋️ Secure Training Grounds</h1>
        <button className={styles.logoutBtn} onClick={handleLogout}>Log Out</button>
      </div>

      <div className={styles.content}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>My Workouts</h2>
          <button className={styles.addBtn} onClick={() => setShowModal(true)}>
            + Add Workout
          </button>
        </div>

        {loading && <p className={styles.muted}>Loading...</p>}
        {error && <p className={styles.error}>{error}</p>}

        {!loading && !error && workouts.length === 0 && (
          <p className={styles.muted}>No workouts yet. Add your first one!</p>
        )}

        {workouts.map(w => (
          <div
            key={w.id}
            className={styles.card}
            onClick={() => onSelectWorkout(w)}
            style={{ cursor: 'pointer' }}
          >
            <div className={styles.cardTop}>
              <span className={styles.workoutName}>{w.name}</span>
              <div className={styles.cardActions}>
                <span className={styles.badge}>{w.workout_type}</span>
                <button
                  className={styles.deleteBtn}
                  onClick={e => handleDelete(e, w.id)}
                  disabled={deletingId === w.id}
                >
                  {deletingId === w.id ? '...' : '🗑'}
                </button>
              </div>
            </div>
            <p className={styles.date}>📅 {w.workout_date}</p>
          </div>
        ))}
      </div>

      {showModal && (
        <AddWorkoutModal
          onClose={() => setShowModal(false)}
          onAdded={handleAdded}
        />
      )}
    </div>
  )
}

export default Dashboard