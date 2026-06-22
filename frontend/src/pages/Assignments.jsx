const assignments = [
	{ title: 'UI Lab Report', detail: 'Due today, 4:00 PM', status: 'Pending' },
	{ title: 'DBMS Query Set', detail: 'Due Friday', status: 'In review' },
	{ title: 'Communication Presentation', detail: 'Due next Monday', status: 'Not started' },
]

function Assignments() {
	return (
		<section className="card section-panel">
			<div className="panel-header">
				<h3>Assignments</h3>
			</div>
			<div className="stack compact">
				{assignments.map((item) => (
					<article key={item.title} className="card list-card">
						<div>
							<p className="card-label">{item.title}</p>
							<p className="card-hint">{item.detail}</p>
						</div>
						<span className="status-pill subtle">{item.status}</span>
					</article>
				))}
			</div>
		</section>
	)
}

export default Assignments
