import './App.css'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Main from './components/Main'
import TrackingPage from './pages/TrackingPage'
import ShippingPage from './pages/ShippingPage'
import ServicesPage from './pages/ServicesPage'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/tracking" element={<TrackingPage />} />
        <Route path="/shipping" element={<ShippingPage />} />
        <Route path="/services" element={<ServicesPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App