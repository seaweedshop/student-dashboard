const items = [
	{ key: 'dashboard', label: 'Dashboard' },
	{ key: 'attendance', label: 'Attendance' },
	{ key: 'assignments', label: 'Assignments' },
	{ key: 'timetable', label: 'Timetable' },
	{ key: 'profile', label: 'Profile' },
]

function Sidebar({ activeView, onViewChange }) {
	return (
		<aside className="sidebar">
			<div>
				<p className="brand-kicker">Campus</p>
				<h2>Nova Violet</h2>
			</div>
			<nav className="sidebar-nav">
				{items.map((item) => (
					<button
						key={item.key}
						type="button"
						className={item.key === activeView ? 'nav-item active' : 'nav-item'}
						onClick={() => onViewChange(item.key)}
					>
						{item.label}
					</button>
				))}
			</nav>
			<div className="sidebar-foot">
				<span>Spring Term</span>
				<strong>92% overall progress</strong>
			</div>
		</aside>
	)
}

export default Sidebar
