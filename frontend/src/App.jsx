import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import axios from "axios";

const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardShell from "./pages/DashboardShell";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<DashboardShell />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

//entry point of application ; contains routes for login, register and dashboard shell