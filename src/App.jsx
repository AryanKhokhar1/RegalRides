import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import InventoryPage from './pages/InventoryPage'
import FeaturedPage from './pages/FeaturedPage'
import ModelsPage from './pages/ModelsPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import CarDetailPage from './pages/CarDetailPage'

function App() {
  const navigationItems = [
    { label: 'Home', to: '/' },
    { label: 'Inventory', to: '/inventory' },
    { label: 'Featured', to: '/featured' },
    { label: 'Models', to: '/models' },
    { label: 'About', to: '/about' }
  ]

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="page-content">
        <header className="top-nav glass-section nav-shell">
          <NavLink to="/" className="signature-logo-wrap" aria-label="Regal Rides Home">
            <span className="signature-logo">Regal Rides</span>
          </NavLink>

          <nav className="nav-links" aria-label="Primary">
            {navigationItems.map((item) => (
              <NavLink key={item.label} to={item.to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <NavLink to="/contact" className="contact-button">
            Contact
          </NavLink>
        </header>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/featured" element={<FeaturedPage />} />
          <Route path="/models" element={<ModelsPage />} />
          <Route path="/car/:carId" element={<CarDetailPage />} />
          <Route path="/benefits" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>

        <footer className="glass-section site-footer">
          <div className="footer-brand">
            <div className="brand-pill">
              <span className="brand-mark">RR</span>
              <span className="brand-name">RegalRides</span>
            </div>
            <p>India’s trusted marketplace for used premium and luxury cars.</p>
            <p className="footer-copy">© 2026 RegalRides. All rights reserved.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Company</h4>
              <NavLink to="/about">About</NavLink>
              <NavLink to="/inventory">Inventory</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </div>
            <div>
              <h4>Services</h4>
              <NavLink to="/about">Verification</NavLink>
              <NavLink to="/about">RC Transfer</NavLink>
              <NavLink to="/about">EMI Support</NavLink>
            </div>
            <div>
              <h4>Support</h4>
              <NavLink to="/contact">Help Center</NavLink>
              <NavLink to="/about">Privacy</NavLink>
              <NavLink to="/about">Terms</NavLink>
            </div>
            <div>
              <h4>Visit</h4>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer">MG Road, Bengaluru</a>
              <a href="tel:+919999999999">+91 99999 99999</a>
              <a href="mailto:support@regalrides.com">support@regalrides.com</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}

export default App
