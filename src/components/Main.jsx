import { useState, useEffect } from 'react'
import clsx from "clsx"
import Loader from './Loader'

export default function Main() {
  const [title] = useState('Polar Express')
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
        <h1 style={{ textAlign: 'center', padding: '20px 0 0', color: '#044D8C' }}>{title}</h1>
        <section className={clsx("hero", "container")}>
            <div className="hero-left">
                <span className="track-label">Track your shipment!</span>
                <form className="track-form">
                    <div className="input-wrapper">
                        <img src="/svg/glass.svg" alt="Search" className="search-icon" />
                        <input type="text" placeholder="Tracking ID: 00345YXZ" />
                    </div>
                    <button type="submit" className="btn-track">Track</button>
                </form>
                <h2 className="hero-title">Choose your perfect<br />delivery price</h2>
            </div>
            <div className="hero-right">
                <img src="/svg/boxes.svg" alt="Boxes" className="hero-boxes" />
            </div>
        </section>

        <div className={clsx("quick-actions", "container")}>
            <img src="/svg/choose_menu.svg" alt="Choose Menu" className="choose-menu-img" />
        </div>

        <section className={clsx("info-section", "container")}>
            <h2 className="section-title">Manage your holiday shipping from anywhere</h2>
            <div className="cards-wrapper">
                <div className="card">
                    <h3>Keep holiday surprises secure</h3>
                    <p>The chilly weather is setting in here in the northern hemisphere, and as we get ready for the holidays many of us are gathering round a cheery fire. But not everyone is enjoying the warmth of this experience.</p>
                    <a href="#" className="card-btn">DISCOVER MORE</a>
                </div>
                <div className="card">
                    <h3>Supporting small businesses</h3>
                    <p>Our Small Business Hub provides you with information and insights needed to help you adapt and keep your business moving.</p>
                    <a href="#" className="card-btn">GO TO SMALL BUSINESS HUB</a>
                </div>
                <div className="card">
                    <h3>Latest news</h3>
                    <p>Get the latest news, including articles on innovation, special announcements and more.</p>
                    <a href="#" className="card-btn">GO TO NEWSROOM</a>
                </div>
            </div>
        </section>
    </main>
  )
}
