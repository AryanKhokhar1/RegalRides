export default function AboutPage() {
  const benefitRows = [
    { title: 'Verified Cars', detail: '240-point inspection, legal screening, and ownership checks.' },
    { title: 'RC Transfer', detail: 'Dedicated support team for fast and accurate transfer process.' },
    { title: 'Warranty', detail: 'Flexible protection plans with premium service center network.' },
    { title: 'EMI Support', detail: 'Multi-bank finance options with competitive premium rates.' },
    { title: 'Doorstep Delivery', detail: 'White-glove enclosed transport and live tracking updates.' },
    { title: 'Trade-in Assistance', detail: 'Instant valuation for your existing premium car.' }
  ]

  return (
    <section className="glass-section inner-page">
      <div className="section-header">
        <p className="eyebrow">About</p>
        <h2>Trusted marketplace for used premium cars</h2>
      </div>
      <div className="about-layout">
        <article className="about-card">
          <h3>Our Mission</h3>
          <p>
            RegalRides simplifies premium car buying by combining verified inventory,
            transparent pricing, and concierge-grade customer service.
          </p>
        </article>
        <article className="about-card">
          <h3>What We Promise</h3>
          <p>
            Every car is evaluated for quality, documentation, and value so buyers can
            purchase with confidence and zero hidden surprises.
          </p>
        </article>
      </div>

      <div className="section-header about-benefits-header">
        <p className="eyebrow">Benefits</p>
        <h2>Everything designed for confidence and convenience</h2>
      </div>
      <div className="benefit-list">
        {benefitRows.map((benefit, index) => (
          <article key={benefit.title} className="benefit-item">
            <span>{`0${index + 1}`}</span>
            <div>
              <h3>{benefit.title}</h3>
              <p>{benefit.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
