const StatelessComponent = ({
  title,
  subtitle,
  count,
  lastAction,
  onIncrement,
  onDecrement,
  onReset,
}) => {
  return (
    <section className="card">
      <div className="badge">Stateless (презентаційний)</div>
      <h2>{title}</h2>
      <p className="subtitle">{subtitle}</p>

      <div className="counter-value" aria-live="polite">
        {count}
      </div>

      <p className="action-log">Остання дія: {lastAction}</p>

      <div className="button-group">
        <button className="btn btn-secondary" type="button" onClick={onDecrement}>
          −1
        </button>
        <button className="btn btn-primary" type="button" onClick={onIncrement}>
          +1
        </button>
        <button className="btn btn-outline" type="button" onClick={onReset}>
          Скинути
        </button>
      </div>
    </section>
  )
}

export default StatelessComponent
