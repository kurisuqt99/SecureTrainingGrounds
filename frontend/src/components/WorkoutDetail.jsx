import { useState, useEffect } from 'react'
import AddThreatModal from './AddThreatModal'
import AddMitigationModal from './AddMitigationModal'
import styles from './WorkoutDetail.module.css'

const API = import.meta.env.VITE_API_URL

function WorkoutDetail({ workout, onBack }) {
  const [threats, setThreats] = useState([])
  const [mitigations, setMitigations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showThreatModal, setShowThreatModal] = useState(false)
  const [showMitigationModal, setShowMitigationModal] = useState(false)

  const token = localStorage.getItem('token')

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      const [threatRes, mitigationRes] = await Promise.all([
        fetch(`${API}/workouts/${workout.id}/threats`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch(`${API}/workouts/${workout.id}/mitigations`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ])

      if (!threatRes.ok || !mitigationRes.ok) {
        setError('Failed to load workout details')
        return
      }

      const [threatData, mitigationData] = await Promise.all([
        threatRes.json(),
        mitigationRes.json()
      ])

      setThreats(threatData)
      setMitigations(mitigationData)
    } catch {
      setError('Could not connect to server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>

      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>← Back</button>
        <h1 className={styles.title}>🏋️ Secure Training Grounds</h1>
      </div>

      <div className={styles.content}>

        {/* Workout summary */}
        <div className={styles.workoutCard}>
          <div className={styles.workoutTop}>
            <span className={styles.workoutName}>{workout.name}</span>
            <span className={styles.badge}>{workout.workout_type}</span>
          </div>
          <p className={styles.date}>📅 {workout.workout_date}</p>
        </div>

        {loading && <p className={styles.muted}>Loading...</p>}
        {error && <p className={styles.error}>{error}</p>}

        {!loading && !error && (
          <>
            {/* Threats */}
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>⚔️ Threats</h2>
                <button
                  className={styles.addThreatBtn}
                  onClick={() => setShowThreatModal(true)}
                >
                  + Add Threat
                </button>
              </div>
              {threats.length === 0 && (
                <p className={styles.muted}>No threats logged yet.</p>
              )}
              {threats.map(t => (
                <div key={t.id} className={styles.card}>
                  <span className={styles.strideBadge}>{t.stride_category}</span>
                  <p className={styles.description}>{t.description}</p>
                </div>
              ))}
            </div>

            {/* Mitigations */}
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>🛡️ Mitigations</h2>
                <button
                  className={styles.addMitigationBtn}
                  onClick={() => setShowMitigationModal(true)}
                >
                  + Add Mitigation
                </button>
              </div>
              {mitigations.length === 0 && (
                <p className={styles.muted}>No mitigations logged yet.</p>
              )}
              {mitigations.map(m => (
                <div key={m.id} className={styles.card}>
                  <span className={styles.controlBadge}>{m.control_type}</span>
                  <p className={styles.description}>{m.description}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {showThreatModal && (
        <AddThreatModal
          workoutId={workout.id}
          onClose={() => setShowThreatModal(false)}
          onAdded={t => setThreats(prev => [...prev, t])}
        />
      )}

      {showMitigationModal && (
        <AddMitigationModal
          workoutId={workout.id}
          onClose={() => setShowMitigationModal(false)}
          onAdded={m => setMitigations(prev => [...prev, m])}
        />
      )}
    </div>
  )
}

export default WorkoutDetail