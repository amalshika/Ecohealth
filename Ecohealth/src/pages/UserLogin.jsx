import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/api'
import './Login.css'

const UserLogin = () => {
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'EpiWild · User Login'
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      await loginUser(values)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel glass-panel">
        <span className="eyebrow">User Login</span>
        <h1>Sign in as a user</h1>
        <p>Enter your credentials to access your personalized dashboard.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input name="email" type="email" value={values.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input name="password" type="password" value={values.password} onChange={handleChange} required />
          </label>
          {error && <div className="error-message">{error}</div>}
          <button className="primary-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <button className="link-button" type="button" onClick={() => navigate('/login')}>
          Back to login options
        </button>
      </section>
    </main>
  )
}

export default UserLogin
