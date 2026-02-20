import { Link } from 'react-router-dom'
import { cars } from '../data/cars'

export default function InventoryPage() {
  const inventory = cars.slice(0, 4)

  return (
    <section className="glass-section inner-page">
      <div className="section-header">
        <p className="eyebrow">Inventory</p>
        <h2>Explore verified premium cars</h2>
      </div>
      <div className="page-grid">
        {inventory.map((car) => (
          <Link key={car.id} className="page-card card-link" to={`/car/${car.id}`}>
            <img src={car.image} alt={car.name} />
            <h3>{car.name}</h3>
            <p>{car.specs}</p>
            <strong>{car.price}</strong>
          </Link>
        ))}
      </div>
    </section>
  )
}
