function StatCard({ label, value, hint }) {
	return (
		<article className="card stat-card">
			<p className="card-label">{label}</p>
			<h3>{value}</h3>
			<p className="card-hint">{hint}</p>
		</article>
	)
}

export default StatCard
