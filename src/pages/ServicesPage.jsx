import { useState, useEffect } from 'react'
import clsx from 'clsx'
import Loader from '../components/Loader'

export default function ServicesPage() {
  const [title] = useState('Our Services')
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
            We offer a full range of logistics and delivery services.
          </p>
          <ul style={{ marginTop: '20px', listStyle: 'disc', paddingLeft: '20px', color: '#666', fontSize: '16px', lineHeight: '2' }}>
            <li>Parcel pick-up & drop-off</li>
            <li>Package tracking & notifications</li>
            <li>Insurance & secure handling</li>
            <li>Business logistics solutions</li>
          </ul>
        </div>
        <div className="hero-right">
          <img src="/svg/boxes.svg" alt="Boxes" className="hero-boxes" />
        </div>
      </section>
    </main>
  )
}
