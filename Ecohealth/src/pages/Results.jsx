import { useEffect } from 'react'
import './Results.css'

const stats = [
  { label: 'Total Infected', value: '23,420', color: '#ff385c', trend: '+18% peak' },
  { label: 'Total Recovered', value: '14,580', color: '#22d17d', trend: '+9% since last run' },
  { label: 'Total Deaths', value: '1,240', color: '#ff7f50', trend: '-4% mortality' },
  { label: 'Survival Rate', value: '93.1%', color: '#4bb0ff', trend: 'Stable' },
  { label: 'Health Score', value: '72', color: '#09f2a2', trend: 'Improving' },
]

const Results = () => {
  useEffect(() => {
    document.title = 'EpiWild · Results'
  }, [])

  return (
    <main className="results-page">
      <header className="page-header glass-panel">
        <h1>Simulation Results</h1>
        <p>Professional analytics summary of the most recent ecosystem simulation.</p>
      </header>
      <div className="results-grid">
        {stats.map((item) => (
          <div key={item.label} className="results-card glass-panel" style={{ borderColor: item.color }}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <span className="results-trend">{item.trend}</span>
            <div className="result-meter">
              <div className="meter-fill" style={{ background: item.color, width: item.label === 'Health Score' ? '72%' : item.label === 'Total Recovered' ? '65%' : item.label === 'Survival Rate' ? '93%' : item.label === 'Total Infected' ? '88%' : '30%' }} />
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Results
