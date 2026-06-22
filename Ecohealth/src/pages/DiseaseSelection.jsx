import { useEffect } from 'react'
import DiseaseCard from '../components/DiseaseCard'
import './DiseaseSelection.css'

const diseases = [
  {
    name: 'Dengue',
    description: 'A mosquito-borne viral disease with seasonal outbreaks.',
    symptoms: 'Fever, rash, headache, joint pain',
    transmission: 'Aedes mosquito bite',
    prevention: 'Use nets, remove standing water, and apply repellents.',
    riskLevel: 'High',
  },
  {
    name: 'Rabies',
    description: 'A viral infection transmitted through animal bites.',
    symptoms: 'Fever, confusion, agitation, paralysis',
    transmission: 'Animal bite or scratch',
    prevention: 'Vaccinate pets, avoid stray animals, and seek immediate care.',
    riskLevel: 'Severe',
  },
  {
    name: 'Bird Flu',
    description: 'A zoonotic influenza spread by infected birds.',
    symptoms: 'Cough, fever, respiratory distress',
    transmission: 'Airborne contact from infected birds',
    prevention: 'Limit bird contact, sanitize wet markets, and monitor wildlife.',
    riskLevel: 'Medium',
  },
  {
    name: 'Malaria',
    description: 'A parasite infection carried by mosquitoes.',
    symptoms: 'Chills, fever, sweating, fatigue',
    transmission: 'Anopheles mosquito bite',
    prevention: 'Sleep under treated nets, treat standing water, and use repellents.',
    riskLevel: 'High',
  },
]

const DiseaseSelection = () => {
  useEffect(() => {
    document.title = 'EpiWild · Diseases'
  }, [])

  return (
    <main className="diseases-page">
      <header className="page-header glass-panel">
        <h1>Disease Selection</h1>
        <p>Select a disease to understand symptoms, transmission, and risk.</p>
      </header>
      <div className="disease-grid">
        {diseases.map((disease) => (
          <DiseaseCard key={disease.name} disease={disease} />
        ))}
      </div>
    </main>
  )
}

export default DiseaseSelection
