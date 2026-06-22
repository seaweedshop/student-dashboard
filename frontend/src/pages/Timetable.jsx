import { timetable } from '../data/timetableData'

function Timetable() {
	return (
		<section className="card section-panel">
			<div className="panel-header">
				<h3>Timetable</h3>
			</div>
			<div className="timetable-grid">
				{timetable.map((item) => (
					<article key={item.time} className="timetable-card">
						<p className="card-label">{item.time}</p>
						<h3>{item.subject}</h3>
						<p className="card-hint">
							{item.room} · {item.type}
						</p>
					</article>
				))}
			</div>
		</section>
	)
}

export default Timetable
