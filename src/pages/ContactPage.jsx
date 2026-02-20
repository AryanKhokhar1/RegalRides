export default function ContactPage() {
  return (
    <section className="glass-section inner-page">
      <div className="section-header">
        <p className="eyebrow">Contact</p>
        <h2>Get in touch with our luxury car advisors</h2>
      </div>
      <div className="contact-grid">
        <article className="contact-card">
          <h3>Call</h3>
          <a href="tel:+919999999999">+91 99999 99999</a>
          <p>Mon - Sat, 10:00 AM to 8:00 PM</p>
        </article>
        <article className="contact-card">
          <h3>WhatsApp</h3>
          <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          <p>Get instant inventory updates and pricing details.</p>
        </article>
        <article className="contact-card">
          <h3>Book Visit</h3>
          <a href="#">Schedule Showroom Visit</a>
          <p>MG Road, Bengaluru • Private lounge viewing available.</p>
        </article>
      </div>
    </section>
  )
}
