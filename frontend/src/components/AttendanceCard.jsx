function AttendanceCard({ subject, percent, status }) {
	return (
		<article className="card list-card">
			<div>
				<p className="card-label">{subject}</p>
				<h3>{percent}%</h3>
			</div>
			<span className="status-pill subtle">{status}</span>
		</article>
	)
}

export default AttendanceCard
