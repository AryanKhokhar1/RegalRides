import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { cars, getCarById } from '../data/cars'

function SocialIcon({ type }) {
  if (type === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.6 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.5 1.6-1.5h1.8V4.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.5H7v3.2h2.9V22h3.7Z" fill="currentColor" />
      </svg>
    )
  }
  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3Zm0 7.8A3.1 3.1 0 1 1 12 8.9a3.1 3.1 0 0 1 0 6.2Z" fill="currentColor" />
        <path d="M17.9 6.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0Z" fill="currentColor" />
        <path d="M12 3.8c2.7 0 3 .01 4.1.06 1.04.05 1.6.22 1.97.37.5.2.85.44 1.23.82.38.38.62.73.82 1.23.15.37.32.93.37 1.97.05 1.1.06 1.44.06 4.1s-.01 3-.06 4.1c-.05 1.04-.22 1.6-.37 1.97-.2.5-.44.85-.82 1.23-.38.38-.73.62-1.23.82-.37.15-.93.32-1.97.37-1.1.05-1.44.06-4.1.06s-3-.01-4.1-.06c-1.04-.05-1.6-.22-1.97-.37a3.3 3.3 0 0 1-1.23-.82 3.3 3.3 0 0 1-.82-1.23c-.15-.37-.32-.93-.37-1.97-.05-1.1-.06-1.44-.06-4.1s.01-3 .06-4.1c.05-1.04.22-1.6.37-1.97.2-.5.44-.85.82-1.23.38-.38.73-.62 1.23-.82.37-.15.93-.32 1.97-.37C9 3.81 9.34 3.8 12 3.8Zm0-1.8c-2.7 0-3.04.01-4.19.06-1.15.05-1.94.24-2.63.5a5.3 5.3 0 0 0-1.91 1.24A5.3 5.3 0 0 0 2.03 5.7c-.26.69-.45 1.48-.5 2.63C1.48 9.48 1.47 9.82 1.47 12.5c0 2.68.01 3.02.06 4.17.05 1.15.24 1.94.5 2.63a5.3 5.3 0 0 0 1.24 1.91 5.3 5.3 0 0 0 1.91 1.24c.69.26 1.48.45 2.63.5 1.15.05 1.49.06 4.19.06 2.7 0 3.04-.01 4.19-.06 1.15-.05 1.94-.24 2.63-.5a5.5 5.5 0 0 0 3.15-3.15c.26-.69.45-1.48.5-2.63.05-1.15.06-1.49.06-4.17 0-2.68-.01-3.02-.06-4.17-.05-1.15-.24-1.94-.5-2.63a5.5 5.5 0 0 0-3.15-3.15c-.69-.26-1.48-.45-2.63-.5C15.04 2.01 14.7 2 12 2Z" fill="currentColor" />
      </svg>
    )
  }
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.4 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM3.9 20V10h3V20h-3Zm5.1 0V10h2.9v1.4h.04c.4-.77 1.39-1.58 2.86-1.58 3.05 0 3.62 2.01 3.62 4.63V20h-3v-4.86c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.27-1.87 2.57V20H9Z" fill="currentColor" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.9 3h2.9l-6.4 7.3L23 21h-6l-4.7-6.2L7 21H4.1l6.8-7.8L1 3h6.1l4.2 5.6L18.9 3Zm-1 16.2h1.7L6.2 4.7H4.4l13.5 14.5Z" fill="currentColor" />
    </svg>
  )
}

export default function HomePage() {
  const brandItems = ['BMW Cars', 'Toyota Cars', 'Mercedes-Benz Cars', 'Volkswagen Cars']
  const carData = useMemo(
    () => ({
      'BMW Cars': {
        ...getCarById('bmw-m240i-coupe'),
        title: 'BMW M240i Coupe',
        metric: '830',
        rangeLabel: 'KM Driving Range',
        subMetric: '30',
        subLabel: 'Year Forward'
      },
      'Toyota Cars': {
        ...getCarById('toyota-crown-hybrid'),
        title: 'Toyota Crown Hybrid',
        metric: '760',
        rangeLabel: 'KM Hybrid Range',
        subMetric: '24',
        subLabel: 'Month Warranty'
      },
      'Mercedes-Benz Cars': {
        ...getCarById('mercedes-c200-progressive'),
        title: 'Mercedes C200 Progressive',
        metric: '810',
        rangeLabel: 'KM Driving Range',
        subMetric: '18',
        subLabel: 'Dealer Verified'
      },
      'Volkswagen Cars': {
        ...getCarById('volkswagen-tiguan-rline'),
        title: 'Volkswagen Tiguan R-Line',
        metric: '700',
        rangeLabel: 'KM Highway Range',
        subMetric: '12',
        subLabel: 'Service Included'
      }
    }),
    []
  )

  const featuredCollection = cars.filter((car) => car.featured).slice(0, 3)

  const whyChooseUs = [
    {
      title: 'Verified Cars',
      text: 'Every listing is inspected with service history, odometer checks, and legal validation.'
    },
    {
      title: 'RC Transfer',
      text: 'Complete RC transfer support handled by our team with end-to-end document tracking.'
    },
    {
      title: 'Warranty',
      text: 'Extended warranty plans available with nationwide premium service network coverage.'
    },
    {
      title: 'EMI Support',
      text: 'Instant EMI assistance with multiple partner banks and flexible tenure options.'
    }
  ]

  const brandPartners = ['BMW', 'Audi', 'Mercedes', 'Lamborghini', 'Porsche', 'Jaguar']

  const testimonials = [
    {
      quote: 'RegalRides made buying my Mercedes feel effortless. Every detail was transparent.',
      author: 'Aarav Mehta',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop'
    },
    {
      quote: 'From inspection report to final delivery, the process felt truly premium end-to-end.',
      author: 'Naina Rao',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop'
    },
    {
      quote: 'The RC transfer and finance process was smooth, quick, and professionally managed.',
      author: 'Rishabh Kapoor',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop'
    }
  ]

  const socialLinks = [
    { name: 'Facebook', type: 'facebook', href: 'https://facebook.com' },
    { name: 'Instagram', type: 'instagram', href: 'https://instagram.com' },
    { name: 'LinkedIn', type: 'linkedin', href: 'https://linkedin.com' },
    { name: 'X', type: 'x', href: 'https://x.com' }
  ]

  const [activeBrand, setActiveBrand] = useState('BMW Cars')
  const [pointerPosition, setPointerPosition] = useState({ x: 50, y: 50 })
  const activeCar = carData[activeBrand]

  return (
    <>
      <section
        className="hero-frame"
        onMouseMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect()
          const pointerX = ((event.clientX - bounds.left) / bounds.width) * 100
          const pointerY = ((event.clientY - bounds.top) / bounds.height) * 100
          setPointerPosition({ x: pointerX, y: pointerY })
        }}
        onMouseLeave={() => setPointerPosition({ x: 50, y: 50 })}
        style={{
          '--pointer-x': `${pointerPosition.x}%`,
          '--pointer-y': `${pointerPosition.y}%`
        }}
      >
        <div className="hero-content">
          <aside className="left-panel">
            <p className="intro-copy">
              Discover certified premium cars with transparent pricing, private inspections,
              and concierge-level support from shortlisting to doorstep delivery.
            </p>

            <div className="social-column" aria-label="Social links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  className="social-dot"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                >
                  <SocialIcon type={social.type} />
                </a>
              ))}
            </div>
          </aside>

          <div className="car-stage">
            <h1 className="headline">{activeCar.title}</h1>

            <Link className="car-visual-link" to={`/car/${activeCar.id}`} aria-label={`Open ${activeCar.title} page`}>
              <div className="car-visual" role="img" aria-label={`${activeCar.title} showcase`}>
                <img src={activeCar.image} alt={activeCar.title} />
              </div>
            </Link>

            <div className="hero-price-chip">
              <span>From {activeCar.price}</span>
              <span>{activeCar.mileage}</span>
            </div>

            <div className="brand-pills">
              {brandItems.map((brand) => (
                <button
                  key={brand}
                  className={`brand-pill-button ${activeBrand === brand ? 'selected' : ''}`}
                  onClick={() => setActiveBrand(brand)}
                  type="button"
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <aside className="right-panel">
            <div className="metric-bubble large">
              <strong>{activeCar.metric}</strong>
              <span>{activeCar.rangeLabel}</span>
            </div>

            <div className="metric-bubble small">
              <strong>{activeCar.subMetric}</strong>
              <span>{activeCar.subLabel}</span>
            </div>

            <article className="offer-card">
              <span className="offer-badge">+</span>
              <div className="offer-image">Featured</div>
              <p>Find the best deals on top-condition luxury pre-owned cars.</p>
            </article>
          </aside>
        </div>

        <div className="floating-dots" aria-hidden="true">
          <span className="dot pulse" />
          <span className="dot" />
          <span className="dot glow" />
          <span className="dot" />
        </div>
      </section>

      <section className="glass-section insight-strip" aria-label="Platform stats">
        <article>
          <h3>2,400+</h3>
          <p>Premium Cars Listed</p>
        </article>
        <article>
          <h3>98%</h3>
          <p>Verified Listing Accuracy</p>
        </article>
        <article>
          <h3>24 hrs</h3>
          <p>Average Deal Closure</p>
        </article>
        <article>
          <h3>4.9/5</h3>
          <p>Client Satisfaction</p>
        </article>
      </section>

      <section className="glass-section featured-section">
        <div className="section-header">
          <p className="eyebrow">Featured Collection</p>
          <h2>Handpicked Luxury Inventory</h2>
        </div>
        <div className="featured-grid">
          {featuredCollection.map((car, index) => (
            <Link key={car.id} className="featured-card card-link" style={{ '--delay': `${index * 0.2}s` }} to={`/car/${car.id}`}>
              <img src={car.image} alt={car.name} />
              <div className="featured-card-content">
                <h3>{car.name}</h3>
                <p>{car.specs}</p>
                <strong>{car.price}</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="glass-section services-section">
        <div className="section-header">
          <p className="eyebrow">Why Choose Us</p>
          <h2>Verified process built for premium buyers</h2>
        </div>
        <div className="services-grid">
          {whyChooseUs.map((service, index) => (
            <article key={service.title} className="service-card" style={{ '--delay': `${index * 0.15}s` }}>
              <span>{`0${index + 1}`}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-section partner-section">
        <div className="section-header">
          <p className="eyebrow">Brand Partners</p>
          <h2>BMW, Audi, Mercedes, Lamborghini and more</h2>
        </div>
        <div className="partner-strip">
          {brandPartners.map((brand) => (
            <span key={brand} className="partner-pill">{brand}</span>
          ))}
        </div>
      </section>

      <section className="glass-section testimonials-section">
        <div className="section-header">
          <p className="eyebrow">Testimonials</p>
          <h2>Customer reviews with real buyer stories</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <article key={item.author} className="testimonial-card">
              <div className="testimonial-user">
                <img src={item.image} alt={item.author} loading="lazy" />
                <span>{item.author}</span>
              </div>
              <p>“{item.quote}”</p>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-section quick-contact-section">
        <div className="section-header">
          <p className="eyebrow">Quick Contact</p>
          <h2>Call, WhatsApp, or book a premium showroom visit</h2>
        </div>
        <div className="cta-actions">
          <a className="cta-primary" href="tel:+919999999999">Call Now</a>
          <a className="cta-secondary" href="https://wa.me/919999999999" target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="cta-secondary" href="#">Book Visit</a>
        </div>
      </section>
    </>
  )
}
