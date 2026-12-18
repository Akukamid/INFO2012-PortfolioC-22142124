import { useState } from 'react'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import ReviewList from './components/ReviewList'

export default function App() {
  const [user, setUser] = useState(null)

  const [authView, setAuthView] = useState('login')

  function logout() {
    sessionStorage.removeItem('authToken')
    setUser(null)
    setAuthView('login')
  }

  if (!user) {
    if (authView === 'register') {
      return <RegisterForm onLogin={setUser} onSwitch={() => setAuthView('login')} />
    }
    return <LoginForm onLogin={setUser} onSwitch={() => setAuthView('register')} />
  }

  return (
    <div className="app">
      <header>
        <span>Welcome, {user.name}</span>
        <button onClick={logout}>Logout</button>
      </header>
      <ReviewList />
    </div>
  )
}
