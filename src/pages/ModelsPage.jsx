export default function ModelsPage() {
  const modelGroups = [
    { brand: 'BMW', models: '3 Series, 5 Series, X5, M340i' },
    { brand: 'Audi', models: 'A4, A6, Q5, Q7' },
    { brand: 'Mercedes', models: 'C-Class, E-Class, GLC, GLE' },
    { brand: 'Lamborghini', models: 'Huracán, Urus, Aventador' },
    { brand: 'Porsche', models: 'Cayenne, Macan, Panamera, 911' },
    { brand: 'Jaguar', models: 'XF, F-Pace, I-Pace' }
  ]

  return (
    <section className="glass-section inner-page">
      <div className="section-header">
        <p className="eyebrow">Models</p>
        <h2>Premium brands and popular model lines</h2>
      </div>
      <div className="model-grid">
        {modelGroups.map((item) => (
          <article key={item.brand} className="model-card">
            <h3>{item.brand}</h3>
            <p>{item.models}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
