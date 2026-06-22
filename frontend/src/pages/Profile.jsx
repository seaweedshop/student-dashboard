import { studentProfile, stats } from '../data/studentData'

function Profile() {
	return (
		<section className="stack">
			<section className="card section-panel">
				<div className="panel-header">
					<h3>Profile</h3>
				</div>
				<div className="profile-card">
					<div className="avatar large">AS</div>
					<div>
						<h2>{studentProfile.name}</h2>
						<p className="section-copy">
							{studentProfile.course} · {studentProfile.year}
						</p>
						<p className="section-copy">{studentProfile.section}</p>
					</div>
				</div>
			</section>

			<section className="stats-grid">
				{stats.slice(0, 2).map((stat) => (
					<article key={stat.label} className="card stat-card">
						<p className="card-label">{stat.label}</p>
						<h3>{stat.value}</h3>
						<p className="card-hint">{stat.hint}</p>
					</article>
				))}
			</section>
		</section>
	)
}

export default Profile
