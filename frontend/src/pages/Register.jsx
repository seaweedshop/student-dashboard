import { useState } from "react";
import { Link, useNavigate,} from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./auth.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      Swal.fire({
        title: "Registered Successfully 🌸",
        text: "Your account has been created!",
        icon: "success",
        confirmButtonColor: "#ff69b4",
      }).then(() => {
  navigate("/");
});
    } catch (err) {
      Swal.fire({
        title: "Registration Failed",
        text: "Something went wrong",
        icon: "error",
      });
    }
  };

  return (
    <div className="auth-container">
      <div className="form-box">
        <h2>Register</h2>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            onChange={handleChange}
          />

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

          <button type="submit">Register</button>
        </form>

        <div className="link-text">
          Already a user? <Link to="/">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;