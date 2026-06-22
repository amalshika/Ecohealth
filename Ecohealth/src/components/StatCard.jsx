import './StatCard.css'

const StatCard = ({ title, value, indicator, themeColor, icon }) => {
  return (
    <div className="stat-card glass-panel" style={{ borderColor: themeColor }}>
      <div className="stat-card-icon" style={{ background: themeColor }}>
        {icon}
      </div>
      <div className="stat-card-content">
        <span className="stat-card-title">{title}</span>
        <span className="stat-card-value">{value}</span>
        <span className={`stat-card-indicator ${indicator.toLowerCase()}`}>{indicator}</span>
      </div>
    </div>
  )
}

export default StatCard
