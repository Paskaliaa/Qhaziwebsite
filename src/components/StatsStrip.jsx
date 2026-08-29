export default function StatsStrip({ stats }) {
  return (
    <div className="stats-strip">
      {stats.map((stat) => (
        <div className="stat-item" key={stat.label}>
          <div className="stat-number">{stat.number}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
