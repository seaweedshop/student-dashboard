import { useState } from "react";
import { Link , useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./auth.css";

function Login()  {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try{
        const response = await axios.post("http://localhost:5000/api/auth/login", formData);
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        Swal.fire({
        title: "Login Successful 🌸",
        text: "Welcome back!",
        icon: "success",
        confirmButtonColor: "#ff69b4",
      }).then(() => {
  navigate("/dashboard");
});
    }
    catch(error){
        Swal.fire({
        title: "Login Failed 💔",
        text: "Please check your credentials and try again.",
        icon: "error",
        confirmButtonColor: "#ff69b4",
      });
    }
    };

    return (
    <div className="auth-container">
      <div className="form-box">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
          />

          <button type="submit">Login</button>
        </form>

        <div className="link-text">
          Not a user yet? <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;