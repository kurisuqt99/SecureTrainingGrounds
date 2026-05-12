import { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import WorkoutDetail from './components/WorkoutDetail'

function App() {
  const [page, setPage] = useState('login')
  const [selectedWorkout, setSelectedWorkout] = useState(null)

  function handleSelectWorkout(workout) {
    setSelectedWorkout(workout)
    setPage('detail')
  }

  return (
    <div>
      {page === 'login' && (
        <Login
          onLogin={() => setPage('dashboard')}
          onRegister={() => setPage('register')}
        />
      )}
      {page === 'register' && (
        <Register
          onRegister={() => setPage('login')}
          onBack={() => setPage('login')}
        />
      )}
      {page === 'dashboard' && (
        <Dashboard
          onLogout={() => setPage('login')}
          onSelectWorkout={handleSelectWorkout}
        />
      )}
      {page === 'detail' && (
        <WorkoutDetail
          workout={selectedWorkout}
          onBack={() => setPage('dashboard')}
        />
      )}
    </div>
  )
}

export default App