import { Link } from 'react-router-dom'
import { cars } from '../data/cars'

export default function FeaturedPage() {
  const highlights = cars.filter((car) => car.featured).slice(0, 3)

  return (
    <section className="glass-section inner-page">
      <div className="section-header">
        <p className="eyebrow">Featured</p>
        <h2>Curated selections from our experts</h2>
      </div>
      <div className="page-grid">
        {highlights.map((item) => (
          <Link key={item.id} className="page-card card-link" to={`/car/${item.id}`}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <strong>{item.price}</strong>
          </Link>
        ))}
      </div>
    </section>
  )
}
