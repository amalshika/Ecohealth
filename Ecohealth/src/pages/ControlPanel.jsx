import { useEffect, useState } from 'react'
import SliderControl from '../components/SliderControl'
import './ControlPanel.css'

const ControlPanel = () => {
  const [controls, setControls] = useState({
    humanPopulation: 82,
    animalPopulation: 54,
    mosquitoDensity: 78,
    waterPollution: 42,
    forestDestruction: 37,
    vaccinationRate: 61,
  })

  useEffect(() => {
    document.title = 'EpiWild · Control Panel'
  }, [])

  const handleChange = (field) => (event) => {
    setControls((prev) => ({ ...prev, [field]: Number(event.target.value) }))
  }

  return (
    <main className="control-page">
      <header className="page-header glass-panel">
        <h1>Control Panel</h1>
        <p>Adjust ecosystem variables to simulate disease spread scenarios.</p>
      </header>
      <div className="control-grid">
        <SliderControl label="Human Population" value={controls.humanPopulation} min={10} max={120} step={1} unit="%" onChange={handleChange('humanPopulation')} />
        <SliderControl label="Animal Population" value={controls.animalPopulation} min={10} max={120} step={1} unit="%" onChange={handleChange('animalPopulation')} />
        <SliderControl label="Mosquito Density" value={controls.mosquitoDensity} min={10} max={120} step={1} unit="%" onChange={handleChange('mosquitoDensity')} />
        <SliderControl label="Water Pollution" value={controls.waterPollution} min={0} max={100} step={1} unit="%" onChange={handleChange('waterPollution')} />
        <SliderControl label="Forest Destruction" value={controls.forestDestruction} min={0} max={100} step={1} unit="%" onChange={handleChange('forestDestruction')} />
        <SliderControl label="Vaccination Rate" value={controls.vaccinationRate} min={0} max={100} step={1} unit="%" onChange={handleChange('vaccinationRate')} />
      </div>
    </main>
  )
}

export default ControlPanel
