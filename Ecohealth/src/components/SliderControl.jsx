import './SliderControl.css'

const SliderControl = ({ label, value, min, max, step, unit, onChange }) => {
  return (
    <div className="slider-control glass-panel">
      <div className="slider-control-header">
        <span>{label}</span>
        <span>{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}

export default SliderControl
