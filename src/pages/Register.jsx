import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../axios/axios";
import { AppState } from "../App";
import AboutMessage from "./AboutMessage";

function Register() {
  const navigate = useNavigate();
  const { setUser } = useContext(AppState); // access context to set user
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: false });
  };

  const inputClass = (field) =>
    fieldErrors[field] ? "form-control border-danger" : "form-control";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Frontend validation
    let tempFieldErrors = {};
    let hasError = false;
    Object.keys(formData).forEach((key) => {
      if (!formData[key]) {
        tempFieldErrors[key] = true;
        hasError = true;
      }
    });

    if (hasError) {
      setFieldErrors(tempFieldErrors);
      setError("Please fill all required fields");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post("/users/register", formData);
      // Automatically log in user after registration
      const loginRes = await axios.post("/users/login", {
        email: formData.email,
        password: formData.password,
      });
      localStorage.setItem("auth-token", loginRes.data.token);
      setUser({ username: loginRes.data.username, userid: loginRes.data.userid });
      navigate("/"); // redirect to home
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to register";
      setError(msg);
      let newFieldErrors = {};
      if (msg.toLowerCase().includes("email")) newFieldErrors.email = true;
      if (msg.toLowerCase().includes("username")) newFieldErrors.username = true;
      if (msg.toLowerCase().includes("password")) newFieldErrors.password = true;
      setFieldErrors(newFieldErrors);
    }

    setLoading(false);
  };

  return (
    <div className="container mt-5 py-4">
      <div className="row justify-content-center align-items-center">
        <div className="col-md-5">
          <div className="p-3 shadow-lg">
            <h2 className="text-center mb-4">Register</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass("email")}
              />
              <div className="d-flex gap-2">
                <input
                  type="text"
                  name="first_name"
                  placeholder="First Name"
                  value={formData.first_name}
                  onChange={handleChange}
                  className={inputClass("first_name")}
                />
                <input
                  type="text"
                  name="last_name"
                  placeholder="Last Name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className={inputClass("last_name")}
                />
              </div>
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className={inputClass("username")}
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={inputClass("password")}
              />
              <button type="submit" className="btn btn-warning fw-bold" disabled={loading}>
                {loading ? "Submitting..." : "Register"}
              </button>
            </form>
            <p className="text-center mt-3">
              Already have an account?{" "}
              <Link to="/login" className="text-warning fw-bold">Log in</Link>
            </p>
          </div>
        </div>
        <div className="col-md-5">
          <AboutMessage />
        </div>
      </div>
    </div>
  );
}

export default Register;


