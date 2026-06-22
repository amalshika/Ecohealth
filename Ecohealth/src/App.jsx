import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import DiseaseSelection from './pages/DiseaseSelection'
import ControlPanel from './pages/ControlPanel'
import Visualization from './pages/Visualization'
import Scenarios from './pages/Scenarios'
import Results from './pages/Results'
import History from './pages/History'
import LoginSelection from './pages/LoginSelection'
import UserLogin from './pages/UserLogin'
import AdminLogin from './pages/AdminLogin'
import Register from './pages/Register'
import './App.css'

const App = () => {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <div className="page-frame">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/diseases" element={<DiseaseSelection />} />
            <Route path="/control" element={<ControlPanel />} />
            <Route path="/visualization" element={<Visualization />} />
            <Route path="/scenarios" element={<Scenarios />} />
            <Route path="/results" element={<Results />} />
            <Route path="/history" element={<History />} />
            <Route path="/login" element={<LoginSelection />} />
            <Route path="/login/user" element={<UserLogin />} />
            <Route path="/login/admin" element={<AdminLogin />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App
