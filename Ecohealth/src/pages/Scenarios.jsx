import { useEffect } from 'react'
import ScenarioCard from '../components/ScenarioCard'
import './Scenarios.css'

const scenarios = [
  {
    title: 'Healthy Ecosystem',
    description: 'Low risk, balanced populations, stable health metrics.',
    icon: '🌿',
    status: 'Stable',
    impact: 'Minimal intervention required',
  },
  {
    title: 'Dengue Outbreak',
    description: 'High mosquito density and rising infections in water zones.',
    icon: '🦟',
    status: 'Alert',
    impact: 'Mosquito control and public warnings',
  },
  {
    title: 'Rabies Spread',
    description: 'Animal bite transmission increases among dogs and wildlife.',
    icon: '🐕',
    status: 'Critical',
    impact: 'Vaccination drives and confinement protocols',
  },
  {
    title: 'Bird Flu Crisis',
    description: 'Airborne transmission from bird pockets stresses the ecosystem.',
    icon: '🐦',
    status: 'High Risk',
    impact: 'Wildlife monitoring and airborne containment',
  },
  {
    title: 'Environmental Collapse',
    description: 'Forest loss and pollution drive health below critical thresholds.',
    icon: '🔥',
    status: 'Extreme',
    impact: 'Emergency restoration and evacuation planning',
  },
]

const Scenarios = () => {
  useEffect(() => {
    document.title = 'EpiWild · Scenarios'
  }, [])

  return (
    <main className="scenarios-page">
      <header className="page-header glass-panel">
        <h1>Scenario Library</h1>
        <p>Choose a scenario to simulate ecosystem stress and response dynamics.</p>
      </header>
      <div className="scenario-grid">
        {scenarios.map((scenario) => (
          <ScenarioCard key={scenario.title} scenario={scenario} />
        ))}
      </div>
    </main>
  )
}

export default Scenarios
