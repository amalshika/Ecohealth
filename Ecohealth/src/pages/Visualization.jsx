import { useEffect } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import ChartSection from '../components/ChartSection'
import './Visualization.css'

const lineData = [
  { day: 'Day 1', infections: 120, recovered: 40, deaths: 4, health: 92, exposure: 10 },
  { day: 'Day 4', infections: 480, recovered: 146, deaths: 12, health: 86, exposure: 18 },
  { day: 'Day 8', infections: 920, recovered: 310, deaths: 28, health: 78, exposure: 24 },
  { day: 'Day 12', infections: 1_310, recovered: 520, deaths: 57, health: 70, exposure: 32 },
  { day: 'Day 16', infections: 1_760, recovered: 690, deaths: 89, health: 64, exposure: 38 },
  { day: 'Day 20', infections: 2_120, recovered: 880, deaths: 115, health: 58, exposure: 44 },
]

const pieData = [
  { name: 'Humans', value: 38 },
  { name: 'Animals', value: 21 },
  { name: 'Mosquitoes', value: 27 },
  { name: 'Water', value: 14 },
]

const insightCards = [
  { label: 'Peak Infection', value: '2,120', color: '#ff4f74' },
  { label: 'Recovery Rate', value: '41.5%', color: '#16ffbf' },
  { label: 'Mortality Rate', value: '5.4%', color: '#ff954d' },
  { label: 'Exposure Index', value: '44', color: '#4f9dff' },
]

const COLORS = ['#22d17d', '#4bb0ff', '#ff385c', '#ffa01f']

const Visualization = () => {
  useEffect(() => {
    document.title = 'EpiWild · Visualization'
  }, [])

  return (
    <main className="visualization-page">
      <header className="page-header glass-panel">
        <h1>Visualization</h1>
        <p>Explore infection growth, recovery, death rates, and ecosystem trends.</p>
      </header>
      <div className="visualization-summary">
        {insightCards.map((item) => (
          <div key={item.label} className="insight-card glass-panel" style={{ borderColor: item.color }}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
      <div className="charts-grid">
        <ChartSection title="Infection Growth">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="5 5" stroke="#1c2f4f" />
              <XAxis dataKey="day" stroke="#9aa0b7" />
              <YAxis stroke="#9aa0b7" />
              <Tooltip contentStyle={{ backgroundColor: '#090f1d', border: '1px solid rgba(75, 176, 255, 0.2)' }} />
              <Line type="monotone" dataKey="infections" stroke="#ff4f74" strokeWidth={3} dot={{ fill: '#ff4f74' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartSection>
        <ChartSection title="Recovery Trend">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="5 5" stroke="#1c2f4f" />
              <XAxis dataKey="day" stroke="#9aa0b7" />
              <YAxis stroke="#9aa0b7" />
              <Tooltip contentStyle={{ backgroundColor: '#090f1d', border: '1px solid rgba(34, 209, 183, 0.22)' }} />
              <Line type="monotone" dataKey="recovered" stroke="#16ffbf" strokeWidth={3} dot={{ fill: '#16ffbf' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartSection>
        <ChartSection title="Death Rate">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="5 5" stroke="#1c2f4f" />
              <XAxis dataKey="day" stroke="#9aa0b7" />
              <YAxis stroke="#9aa0b7" />
              <Tooltip contentStyle={{ backgroundColor: '#090f1d', border: '1px solid rgba(255, 149, 77, 0.22)' }} />
              <Line type="monotone" dataKey="deaths" stroke="#ff954d" strokeWidth={3} dot={{ fill: '#ff954d' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartSection>
        <ChartSection title="Population Distribution">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} dataKey="value" innerRadius={60} outerRadius={90} paddingAngle={4}>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#090f1d', border: '1px solid rgba(255, 255, 255, 0.12)' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartSection>
        <ChartSection title="Ecosystem Health Trend">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="5 5" stroke="#1c2f4f" />
              <XAxis dataKey="day" stroke="#9aa0b7" />
              <YAxis stroke="#9aa0b7" domain={[50, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#090f1d', border: '1px solid rgba(75, 176, 255, 0.2)' }} />
              <Line type="monotone" dataKey="health" stroke="#4bb0ff" strokeWidth={3} dot={{ fill: '#4bb0ff' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartSection>
      </div>
    </main>
  )
}

export default Visualization
