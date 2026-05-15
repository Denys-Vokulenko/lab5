import { useState, useEffect } from 'react'
import clsx from 'clsx'
import Loader from '../components/Loader'

export default function TrackingPage() {
  const [title] = useState('Track Your Shipment')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <main className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Loader />
      </main>
    )
  }

  return (
    <main className="main-content">
      <section className={clsx("hero", "container")}>
        <div className="hero-left">
          <h1>{title}</h1>
          <p style={{ marginTop: '20px', fontSize: '18px', color: '#666' }}>
            Enter your tracking ID below to see the real-time status of your shipment.
          </p>
          <form className="track-form" style={{ marginTop: '20px' }}>
            <div className="input-wrapper">
              <img src="/svg/glass.svg" alt="Search" className="search-icon" />
              <input type="text" placeholder="Tracking ID: 00345YXZ" />
            </div>
            <button type="submit" className="btn-track">Track</button>
          </form>
        </div>
        <div className="hero-right">
          <img src="/svg/boxes.svg" alt="Boxes" className="hero-boxes" />
        </div>
      </section>
    </main>
  )
}
