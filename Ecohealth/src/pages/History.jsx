import { useEffect, useState } from 'react'
import { fetchSimulationHistory } from '../services/api'
import './History.css'

const dummyHistory = [
  { id: 1, date: '2026-06-12', disease: 'Dengue', result: 'Moderate spread / recovery improving' },
  { id: 2, date: '2026-06-08', disease: 'Rabies', result: 'Contained with vaccination' },
  { id: 3, date: '2026-06-03', disease: 'Bird Flu', result: 'High alert / respiratory surge' },
]

const History = () => {
  const [history, setHistory] = useState(dummyHistory)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    document.title = 'EpiWild · History'
  }, [])

  useEffect(() => {
    const loadHistory = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchSimulationHistory()
        setHistory(data || dummyHistory)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadHistory()
  }, [])

  return (
    <main className="history-page">
      <header className="page-header glass-panel">
        <h1>Simulation History</h1>
        <p>Review past simulations, disease types, and outcome summaries.</p>
      </header>
      <div className="history-panel glass-panel">
        {loading && <p className="status-message">Loading history...</p>}
        {error && <p className="status-message error">{error}</p>}
        <div className="history-list">
          {history.map((item) => (
            <div key={item.id} className="history-row">
              <span>{item.date}</span>
              <span>{item.disease}</span>
              <span>{item.result}</span>
              <button className="details-button">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

export default History
