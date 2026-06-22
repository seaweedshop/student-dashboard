import Navbar from '../components/navbar'
import Sidebar from '../components/sidebar'

function DashboardLayout({ activeView, onViewChange, children, onLogout }) {
	return (
		<div className="dashboard-shell">
			<Sidebar activeView={activeView} onViewChange={onViewChange} />
			<div className="dashboard-main">
				<Navbar activeView={activeView}  onLogout={onLogout}/>
				<main className="dashboard-content">{children}</main>
			</div>
		</div>
	)
}

export default DashboardLayout
