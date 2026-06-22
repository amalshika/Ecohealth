import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

const LoginSelection = () => {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'EpiWild · Login'
  }, [])

  return (
    <main className="login-page">
      <section className="login-panel glass-panel">
        <span className="eyebrow">Access Control</span>
        <h1>Choose a login option</h1>
        <p>Select the login type that matches your access level to continue.</p>
        <div className="login-buttons">
          <button className="secondary-button" onClick={() => navigate('/login/user')}>
            User Login
          </button>
          <button className="secondary-button" onClick={() => navigate('/login/admin')}>
            Admin Login
          </button>
        </div>
        <button className="primary-button" type="button" onClick={() => navigate('/register')}>
          Register new account
        </button>
      </section>
    </main>
  )
}

export default LoginSelection
