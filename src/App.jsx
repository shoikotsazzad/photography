import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './responsive.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutMe from './pages/AboutMe'
import ContactMe from './pages/ContactMe'

function App() {
  return (
    <Router>
      <div className="min-h-screen" style={{ backgroundColor: '#F5F0E8' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/contact" element={<ContactMe />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
