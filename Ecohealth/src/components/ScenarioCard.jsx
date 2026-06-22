import './ScenarioCard.css'

const ScenarioCard = ({ scenario }) => {
  return (
    <div className="scenario-card glass-panel">
      <div className="scenario-icon">{scenario.icon}</div>
      <div className="scenario-details">
        <div className="scenario-top">
          <h3>{scenario.title}</h3>
          <span className={`scenario-status status-${scenario.status.toLowerCase().replace(/\s/g, '-')}`}>
            {scenario.status}
          </span>
        </div>
        <p>{scenario.description}</p>
        <div className="scenario-impact">{scenario.impact}</div>
      </div>
      <button className="scenario-button">Start Scenario</button>
    </div>
  )
}

export default ScenarioCard
