import { useState, useEffect } from "react";
import StatCard from '../components/StatCard';
import NotificationCard from '../components/NotificationCard';
import WelcomePopup from "../components/WelcomePopup";
import axios from "axios";
import "./dashboard.css";

function Dashboard() {
  const [showPopup, setShowPopup] = useState(false);
  const [profile, setProfile] = useState(null);
  const [user, setUser] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    axios.get("http://localhost:5000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => setUser(r.data)).catch(console.error);
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const r = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(r.data);
      } catch (e) { console.error(e); }
    };
    fetchProfile();
  }, []);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const [assignmentsRes, timetableRes] = await Promise.all([
          axios.get("http://localhost:5000/api/auth/assignments", { headers }),
          axios.get("http://localhost:5000/api/auth/today-timetable", { headers }),
        ]);
        setAttendance([]);
        setAssignments(assignmentsRes.data);
        setTimetable(timetableRes.data);
      } catch (e) { console.error(e); }
    };
    fetchDashboardData();
  }, []);

  const avgAttendance = attendance.length
    ? `${Math.round(attendance.reduce((s, i) => s + i.percentage, 0) / attendance.length)}%`
    : "0%";

  const initials = user?.name
    ? user.name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase()
    : "S";

  return (
    <div className="nv-dash">
      {showPopup && (
        <WelcomePopup name={user?.name || "Student"} onClose={() => setShowPopup(false)} />
      )}

      {/* ── Topbar ── */}
      <div className="nv-topbar">
        <div className="nv-topbar-left">
          <p className="nv-context">Student Dashboard</p>
          <h1>Dashboard Overview</h1>
        </div>
        <div className="nv-topbar-right">
          <div className="nv-active-badge">
            <span className="nv-dot" />
            Active now
          </div>
          <div className="nv-avatar">{initials}</div>
        </div>
      </div>

      <div className="nv-content">

        {/* ── Welcome ── */}
        <div className="nv-welcome">
          <div>
            <p className="nv-welcome-eyebrow">Welcome back</p>
            <h2 className="nv-welcome-name">{user ? user.name : "Student"}</h2>
            <p className="nv-welcome-sub">
              {profile ? profile.course : "Course"} · {profile ? profile.year : "Year"} · {profile ? profile.section : "Section"}
            </p>
          </div>
          <div className="nv-roll">
            <p className="nv-roll-label">Roll No.</p>
            <p className="nv-roll-value">{profile ? profile.student_id : "Loading..."}</p>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="nv-stats">
          <div className="nv-stat">
            <div className="nv-stat-icon-wrap navy"></div>
            <p className="nv-stat-label">Attendance</p>
            <p className="nv-stat-value">{avgAttendance}</p>
            <p className="nv-stat-desc">Overall average</p>
          </div>
          <div className="nv-stat">
            <div className="nv-stat-icon-wrap gold"></div>
            <p className="nv-stat-label">Assignments</p>
            <p className="nv-stat-value">{assignments.length}</p>
            <p className="nv-stat-desc">Total assigned</p>
          </div>
          <div className="nv-stat">
            <div className="nv-stat-icon-wrap navy"></div>
            <p className="nv-stat-label">CGPA</p>
            <p className="nv-stat-value">{profile?.cgpa || "N/A"}</p>
            <p className="nv-stat-desc">Current standing</p>
          </div>
          <div className="nv-stat">
            <div className="nv-stat-icon-wrap gold">🗓</div>
            <p className="nv-stat-label">Classes Today</p>
            <p className="nv-stat-value">{timetable.length}</p>
            <p className="nv-stat-desc">
              {timetable[0] ? `Next at ${timetable[0].time_slot}` : "No classes"}
            </p>
          </div>
        </div>

        {/* ── Schedule + Notes ── */}
        <div className="nv-two-col">
          <div className="nv-panel">
            <div className="nv-panel-header">
              <h3 className="nv-panel-title">Today's schedule</h3>
              <span className="nv-pill">{timetable.length} classes</span>
            </div>
            <div className="nv-schedule-list">
              {timetable.length === 0 && <p className="nv-empty">No classes today.</p>}
              {timetable.map((item, i) => (
                <div key={i} className="nv-srow">
                  <span className="nv-stime">{item.time_slot}</span>
                  <span className="nv-sdot" />
                  <span className="nv-ssubject">{item.subject}</span>
                  <span className="nv-sroom">{item.room}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="nv-panel">
            <div className="nv-panel-header">
              <h3 className="nv-panel-title">Recent notes</h3>
            </div>
            <div className="nv-notes">
              <div className="nv-note">
                <p className="nv-note-type">Info</p>
                <p className="nv-note-text">No notes available right now.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Attendance Snapshot ── */}
        <div className="nv-snap">
          <p className="nv-section-label">Attendance snapshot</p>
          <div className="nv-att-grid">
            {attendance.length === 0 && <p className="nv-empty">No attendance data yet.</p>}
            {attendance.map((item) => (
              <div key={item.subject} className="nv-att-card">
                <div className="nv-att-top">
                  <span className="nv-att-subject">{item.subject}</span>
                  <span className="nv-att-pct">{item.percentage}%</span>
                </div>
                <div className="nv-att-bar-wrap">
                  <div className="nv-att-bar" style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
