import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

const Home = () => {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'EpiWild · Home'
  }, [])

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content glass-panel">
          <span className="eyebrow">Futuristic Research Platform</span>
          <h1>EpiWild</h1>
          <p>Disease Spread Ecosystem Simulator</p>
          <button className="primary-button" onClick={() => navigate('/dashboard')}>
            Start Simulation
          </button>
        </div>
        <div className="hero-background" />
        <div className="hero-visual">
          <div className="visual-orb orb-one" />
          <div className="visual-orb orb-two" />
          <div className="visual-card card-one">
            <span>AI Health</span>
            <strong>86%</strong>
          </div>
          <div className="visual-card card-two">
            <span>Infection Rate</span>
            <strong>1.7x</strong>
          </div>
          <div className="visual-grid">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>
      <section className="intro-section glass-panel">
        <h2>About EpiWild</h2>
        <p>
          EpiWild is a next-generation ecosystem simulator built for scientific monitoring
          and interactive outbreak planning. Control variables, visualize spread dynamics,
          and compare scenario outcomes in a responsive dashboard.
        </p>
      </section>
      <section className="features-section">
        <div className="feature-card glass-panel">
          <h3>Realistic Ecosystems</h3>
          <p>Simulate interactions across humans, animals, water sources, and forests.</p>
        </div>
        <div className="feature-card glass-panel">
          <h3>Interactive Controls</h3>
          <p>Adjust population density, pollution, vaccination, and ecosystem stress.</p>
        </div>
        <div className="feature-card glass-panel">
          <h3>Visual Intelligence</h3>
          <p>Track infections, recoveries, deaths, and health trends in real time.</p>
        </div>
      </section>
      <section className="prevention-section">
        <h2>Prevention Measures</h2>
        <div className="prevention-grid">
          <div className="prevention-card glass-panel">
            <h3>Vaccination & Monitoring</h3>
            <p>Deploy immunization campaigns, track exposure, and protect vulnerable populations.</p>
          </div>
          <div className="prevention-card glass-panel">
            <h3>Vector Control</h3>
            <p>Reduce mosquito breeding sites, improve water safety, and maintain healthy habitats.</p>
          </div>
          <div className="prevention-card glass-panel">
            <h3>Wildlife Safety</h3>
            <p>Monitor animal health, manage stray populations, and avoid contaminated zones.</p>
          </div>
          <div className="prevention-card glass-panel">
            <h3>Environment Resilience</h3>
            <p>Protect forests, limit pollution, and stabilize ecosystems before outbreaks escalate.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
