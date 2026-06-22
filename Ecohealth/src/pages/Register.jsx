import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../services/api'
import './Login.css'

const Register = () => {
  const navigate = useNavigate()
  const [values, setValues] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
  })
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'EpiWild · Register'
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    setSuccess(null)
    setIsSubmitting(true)

    try {
      await registerUser(values)
      navigate('/login')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel glass-panel">
        <span className="eyebrow">Create Account</span>
        <h1>Register</h1>
        <p>Enter your details to create a new account and continue.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input name="full_name" type="text" value={values.full_name} onChange={handleChange} required />
          </label>
          <label>
            Email address
            <input name="email" type="email" value={values.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input name="password" type="password" value={values.password} onChange={handleChange} required />
          </label>
          <label>
            Confirm password
            <input name="confirm_password" type="password" value={values.confirm_password} onChange={handleChange} required />
          </label>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          <button className="primary-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Registering...' : 'Register'}
          </button>
        </form>
        <button className="link-button" type="button" onClick={() => navigate('/login')}>
          Back to login options
        </button>
      </section>
    </main>
  )
}

export default Register
