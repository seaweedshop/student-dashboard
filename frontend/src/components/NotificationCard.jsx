function NotificationCard({ title, detail, tone = 'default' }) {
	return (
		<article className={`card note-card ${tone}`}>
			<p className="card-label">{title}</p>
			<p className="card-hint">{detail}</p>
		</article>
	)
}

export default NotificationCard
