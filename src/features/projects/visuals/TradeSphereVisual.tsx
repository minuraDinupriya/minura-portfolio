const NAV_ITEMS = ['Overview', 'Inventory', 'Orders', 'Customers'] as const

const METRICS = [
  { label: 'TOTAL PRODUCTS', value: '—', note: 'Catalog' },
  { label: 'STOCK STATUS', value: 'Live', note: 'Reserved + available' },
  { label: 'FULFILLMENT', value: 'Flow', note: 'Order operations' },
] as const

export function TradeSphereVisual() {
  return (
    <div
      className="dashboard"
      aria-label="Conceptual TradeSphere dashboard mockup"
    >
      <div className="mock-label">CONCEPTUAL UI MOCKUP</div>
      <aside>
        <b>TS</b>
        {NAV_ITEMS.map((item, index) => (
          <span className={index === 1 ? 'active' : ''} key={item}>
            {item.slice(0, 1)}
            <small>{item}</small>
          </span>
        ))}
      </aside>
      <div className="dash-main">
        <header>
          <div>
            <small>WAREHOUSE / CENTRAL</small>
            <h4>Inventory overview</h4>
          </div>
          <i />
        </header>
        <div className="metric-row">
          {METRICS.map((metric) => (
            <div key={metric.label}>
              <small>{metric.label}</small>
              <b>{metric.value}</b>
              <em>{metric.note}</em>
            </div>
          ))}
        </div>
        <div className="chart">
          <div className="chart-head">
            <b>Inventory movement</b>
            <span>Concept preview</span>
          </div>
          <svg viewBox="0 0 500 130" aria-hidden="true">
            <defs>
              <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#8b5cf6" stopOpacity=".35" />
                <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              className="area"
              d="M0 110 C65 105 70 72 130 80S205 32 275 50s98-20 150-6 55-25 75-30V130H0Z"
            />
            <path d="M0 110 C65 105 70 72 130 80S205 32 275 50s98-20 150-6 55-25 75-30" />
          </svg>
        </div>
      </div>
    </div>
  )
}
