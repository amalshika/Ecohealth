import './DiseaseCard.css'

const DiseaseCard = ({ disease }) => {
  return (
    <div className="disease-card glass-panel">
      <div className="disease-card-header">
        <h3>{disease.name}</h3>
        <span className={`risk-pill ${disease.riskLevel.toLowerCase()}`}>{disease.riskLevel}</span>
      </div>
      <p>{disease.description}</p>
      <div className="disease-meta">
        <div>
          <strong>Symptoms:</strong>
          <p>{disease.symptoms}</p>
        </div>
        <div>
          <strong>Transmission:</strong>
          <p>{disease.transmission}</p>
        </div>
        <div>
          <strong>Prevention:</strong>
          <p>{disease.prevention}</p>
        </div>
      </div>
    </div>
  )
}

export default DiseaseCard
