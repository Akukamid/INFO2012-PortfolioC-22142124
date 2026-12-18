import { useState } from 'react'

export default function RegisterForm({ onLogin, onSwitch }) {
  const [name, setName] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (!agreed) {
      setError('Please agree to the terms and conditions.')
      return
    }
    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'Registration failed. Please try again.')
        return
      }
      sessionStorage.setItem('authToken', data.token)
      onLogin(data.user)
    } catch {
      setError('Could not reach the registration server.')
    }
  }

  return (
    <div className="login-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label>Name <input required value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Email <input type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Password <input type="password" required value={password} onChange={e => setPassword(e.target.value)} /></label>
        <label><input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} /> I agree to the terms and conditions</label>
        <button type="submit">Register</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      <p className="switch-link">Already registered? <button onClick={onSwitch}>Back to login</button></p>
    </div>
  )
}
