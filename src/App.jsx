import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import Infrastructure from './pages/Infrastructure'
import Studio from './pages/Studio'
import Services from './pages/Services'
import Vault from './pages/Vault'
import './styles/globals.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/vault" element={<Vault />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App