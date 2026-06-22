import { useMemo, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Dashboard from "./Dashboard";
import Attendance from "./Attendance";
import Assignments from "./Assignments";
import Timetable from "./Timetable";
import Profile from "./Profile";

const views = {
  dashboard: Dashboard,
  attendance: Attendance,
  assignments: Assignments,
  timetable: Timetable,
  profile: Profile,
};

function DashboardShell() {
  //protectedroute or auth check
  const navigate = useNavigate();
  useEffect(() => {
  const token =
    localStorage.getItem("token");

  if (!token) {
    navigate("/");
    }
   }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  const [activeView, setActiveView] =
    useState("dashboard");

  const ActiveView = useMemo(
    () => views[activeView] ?? Dashboard,
    [activeView]
  );

  return (
    <DashboardLayout
      activeView={activeView}
      onViewChange={setActiveView}
      onLogout={logout}
    >
      <ActiveView />
    </DashboardLayout>
  );
}

export default DashboardShell;

//handles dashboard navigation and layout; renders the appropriate view based on user selection