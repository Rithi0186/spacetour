import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Destinations from './pages/Destinations'
import Training from './pages/Training'
import Safety from './pages/Safety'
import ScrollToTop from './components/ScrollToTop'

import Footer from './components/Footer'

function App() {
  return (
    <Router basename="/spacetour/">
      <ScrollToTop />
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/training" element={<Training />} />
          <Route path="/safety" element={<Safety />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
