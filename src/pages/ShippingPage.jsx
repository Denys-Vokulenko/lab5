import { useState, useEffect } from 'react'
import clsx from 'clsx'
import Loader from '../components/Loader'

export default function ShippingPage() {
  const [title] = useState('Shipping Services')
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
            Choose from a variety of shipping options tailored to your needs.
          </p>
          <ul style={{ marginTop: '20px', listStyle: 'disc', paddingLeft: '20px', color: '#666', fontSize: '16px', lineHeight: '2' }}>
            <li>Express Delivery — next day guarantee</li>
            <li>Standard Shipping — 3-5 business days</li>
            <li>Economy — budget-friendly options</li>
            <li>International — worldwide shipping</li>
          </ul>
        </div>
        <div className="hero-right">
          <img src="/svg/boxes.svg" alt="Boxes" className="hero-boxes" />
        </div>
      </section>
    </main>
  )
}
