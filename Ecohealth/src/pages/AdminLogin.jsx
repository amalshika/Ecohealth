import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminLogin } from '../services/api'
import './Login.css'

const AdminLogin = () => {
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '', admin_key: '' })
  const [error, setError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'EpiWild · Admin Login'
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
      await adminLogin(values)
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
        <span className="eyebrow">Administrator Access</span>
        <h1>Admin sign in</h1>
        <p>Use your admin credentials to manage system settings and reports.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Admin Email
            <input name="email" type="email" value={values.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input name="password" type="password" value={values.password} onChange={handleChange} required />
          </label>
          <label>
            Admin Key
            <input name="admin_key" type="text" value={values.admin_key} onChange={handleChange} required />
          </label>
          {error && <div className="error-message">{error}</div>}
          <button className="primary-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Admin login'}
          </button>
        </form>
        <button className="link-button" type="button" onClick={() => navigate('/login')}>
          Back to login options
        </button>
      </section>
    </main>
  )
}

export default AdminLogin
