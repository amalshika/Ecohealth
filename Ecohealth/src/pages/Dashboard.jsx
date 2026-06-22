import { useEffect, useMemo } from 'react'
import StatCard from '../components/StatCard'
import './Dashboard.css'

const metrics = [
  { title: 'Human Population', value: '82,400', indicator: 'Stable', themeColor: '#09f2a2', icon: '👤' },
  { title: 'Dog Population', value: '18,320', indicator: 'Rising', themeColor: '#4bb0ff', icon: '🐕' },
  { title: 'Bird Population', value: '43,900', indicator: 'Declining', themeColor: '#ff7f50', icon: '🐦' },
  { title: 'Mosquito Population', value: '76,150', indicator: 'High', themeColor: '#ff385c', icon: '🦟' },
  { title: 'Water Sources', value: '58%', indicator: 'Moderate', themeColor: '#00b0ff', icon: '💧' },
  { title: 'Forest Coverage', value: '64%', indicator: 'Critical', themeColor: '#22d17d', icon: '🌲' },
  { title: 'Vaccination Coverage', value: '61%', indicator: 'Improving', themeColor: '#7cfc00', icon: '💉' },
  { title: 'Pollution Index', value: '42', indicator: 'Warning', themeColor: '#ffa500', icon: '⚠️' },
  { title: 'Alert Level', value: '3/5', indicator: 'Elevated', themeColor: '#ff1493', icon: '🚨' },
]

const Dashboard = () => {
  useEffect(() => {
    document.title = 'EpiWild · Dashboard'
  }, [])

  const healthScore = useMemo(() => 72, [])
  const projectedSpread = useMemo(() => '17% increase', [])

  const preventionItems = [
    {
      title: 'Vaccination & Monitoring',
      description: 'Deploy immunization programs, screen wild and domestic animals, and maintain outbreak alerts.',
      color: '#22d17d',
    },
    {
      title: 'Vector & Water Control',
      description: 'Remove standing water, treat water reservoirs, and reduce mosquito breeding habitats.',
      color: '#4bb0ff',
    },
    {
      title: 'Forest Resilience',
      description: 'Protect forest corridors, restore vegetation, and reduce habitat fragmentation.',
      color: '#ffa01f',
    },
    {
      title: 'Community Safety',
      description: 'Educate residents, enforce safe animal handling, and maintain public health protocols.',
      color: '#ff385c',
    },
  ]

  const wildlifeSafety = {
    title: 'Wildlife Safety Measures',
    description: 'Prevent risky human-wildlife contact, track ill animals, and create secure buffer zones around habitats.',
    highlights: [
      'Monitor wild animal behavior and report unusual patterns',
      'Vaccinate companion animals and limit stray population exposure',
      'Create clear boundaries between forest zones and human activity',
      'Avoid feeding or approaching wildlife to reduce transmission risk',
    ],
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-intro glass-panel dashboard-intro-grid">
        <div>
          <h1>Dashboard</h1>
          <p>Monitor the current ecosystem status and early alert metrics with live simulation cues.</p>
          <div className="dashboard-badges">
            <span className="badge badge-green">Eco Resilience</span>
            <span className="badge badge-red">Outbreak Watch</span>
            <span className="badge badge-blue">Hydration Safety</span>
          </div>
        </div>
        <div className="health-score-card glass-panel">
          <span>Ecosystem Health</span>
          <div className="progress-ring progress-ring-glow">
            <div className="progress-inner">{healthScore}%</div>
          </div>
          <div className="projected-spread">
            <span>Projected Spread</span>
            <strong>{projectedSpread}</strong>
          </div>
        </div>
      </div>
      <div className="stats-grid">
        {metrics.map((metric) => (
          <StatCard key={metric.title} {...metric} />
        ))}
      </div>
      <section className="prevention-dashboard glass-panel">
        <div className="prevention-header">
          <div>
            <h2>Prevention Control Panel</h2>
            <p>Detailed prevention actions to reduce outbreak risk and protect wildlife habitats.</p>
          </div>
          <div className="safety-pill">Wildlife Safety Priority</div>
        </div>
        <div className="prevention-grid">
          {preventionItems.map((item) => (
            <div key={item.title} className="prevention-card" style={{ borderColor: item.color }}>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
        <div className="wildlife-safety-card">
          <h3>{wildlifeSafety.title}</h3>
          <p>{wildlifeSafety.description}</p>
          <ul>
            {wildlifeSafety.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default Dashboard
