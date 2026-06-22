import AttendanceCard from '../components/AttendanceCard'
import { attendanceBySubject } from '../data/attendanceData'

function Attendance() {
	return (
		<section className="stack">
			<section className="card section-panel">
				<div className="panel-header">
					<h3>Attendance by subject</h3>
					<span className="status-pill subtle">Goal: 90%+</span>
				</div>
				<div className="stack compact">
					{attendanceBySubject.map((item) => (
						<AttendanceCard key={item.subject} {...item} />
					))}
				</div>
			</section>
		</section>
	)
}

export default Attendance
