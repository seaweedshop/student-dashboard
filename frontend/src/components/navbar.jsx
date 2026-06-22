function Navbar({ activeView , onLogout,}) {
	const titles = {
		dashboard: 'Dashboard Overview',
		attendance: 'Attendance',
		assignments: 'Assignments',
		timetable: 'Timetable',
		profile: 'Profile',
	}

	return (
		<header className="topbar">
			<div>
				<p className="eyebrow">Student Dashboard</p>
				<h1>{titles[activeView] ?? 'Dashboard Overview'}</h1>
			</div>
			<div className="topbar-meta">
				<span className="status-pill">Active now</span>
				<div className="avatar">SA</div>
			</div>
			<button className="logout-btn" onClick={onLogout}> Logout</button>
		</header>
	)
}

export default Navbar
