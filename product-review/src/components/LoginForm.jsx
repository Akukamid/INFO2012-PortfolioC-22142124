import { useState } from 'react'

export default function LoginForm({ onLogin, onSwitch }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'Login failed. Please try again.')
        return
      }
      sessionStorage.setItem('authToken', data.token)
      onLogin(data.user)
    } catch {
      setError('Could not reach the login server.')
    }
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Email <input type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Password <input type="password" required value={password} onChange={e => setPassword(e.target.value)} /></label>
        <button type="submit">Login</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      <p className="switch-link">Need an account? <button onClick={onSwitch}>Register</button></p>
    </div>
  )
}
