import { Link, useParams } from 'react-router-dom'
import { cars, getCarById } from '../data/cars'

export default function CarDetailPage() {
  const { carId } = useParams()
  const car = getCarById(carId)

  if (!car) {
    return (
      <section className="glass-section inner-page">
        <div className="section-header">
          <p className="eyebrow">Car Not Found</p>
          <h2>This car page does not exist</h2>
        </div>
        <div className="cta-actions">
          <Link className="cta-primary" to="/inventory">Back to Inventory</Link>
        </div>
      </section>
    )
  }

  const relatedCars = cars.filter((item) => item.brand === car.brand && item.id !== car.id).slice(0, 3)

  return (
    <section className="glass-section inner-page">
      <div className="section-header">
        <p className="eyebrow">Car Details</p>
        <h2>{car.name}</h2>
      </div>

      <div className="car-detail-layout">
        <article className="page-card">
          <img src={car.image} alt={car.name} />
        </article>

        <article className="about-card">
          <h3>{car.price}</h3>
          <p>{car.specs}</p>
          <p>{car.description}</p>
          <div className="detail-pills">
            <span className="partner-pill">Brand: {car.brand}</span>
            <span className="partner-pill">Year: {car.year}</span>
            <span className="partner-pill">Mileage: {car.mileage}</span>
            <span className="partner-pill">Fuel: {car.fuel}</span>
          </div>
          <div className="cta-actions car-detail-actions">
            <Link className="cta-primary" to="/contact">Book This Car</Link>
            <Link className="cta-secondary" to="/inventory">Back to Inventory</Link>
          </div>
        </article>
      </div>

      {relatedCars.length > 0 && (
        <>
          <div className="section-header car-detail-related-header">
            <p className="eyebrow">Similar Cars</p>
            <h2>More from {car.brand}</h2>
          </div>
          <div className="page-grid">
            {relatedCars.map((item) => (
              <Link key={item.id} className="page-card card-link" to={`/car/${item.id}`}>
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p>{item.specs}</p>
                <strong>{item.price}</strong>
              </Link>
            ))}
          </div>
        </>
      )}
    </section>
  )
}