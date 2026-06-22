import './ChartSection.css'

const ChartSection = ({ title, children }) => {
  return (
    <section className="chart-section glass-panel">
      <div className="chart-section-header">
        <h3>{title}</h3>
      </div>
      <div className="chart-section-body">{children}</div>
    </section>
  )
}

export default ChartSection
