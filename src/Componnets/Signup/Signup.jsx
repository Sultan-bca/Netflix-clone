import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [action, setAction] = useState("Login");
  const [successMsg, setSuccessMsg] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.email || !formData.password) return;

    setSuccessMsg("Successfully logged in, now enjoy Netflix 🎬");

    setTimeout(() => {
      setSuccessMsg("");
      navigate("/");
    }, 2000);
  };

  return (
    <div className="signup-page">
      <div className="signup-box">

        <h1>{action === "Login" ? "Sign In" : "Sign Up"}</h1>

        {successMsg && <p className="success-msg">{successMsg}</p>}

        {!successMsg && (
          <>
            {action === "Sign up" && (
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email or phone number"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />

            <button onClick={handleSubmit}>
              {action === "Login" ? "Sign In" : "Sign Up"}
            </button>

            <div className="switch">
              {action === "Login" ? (
                <p>
                  New to Netflix?
                  <span onClick={() => setAction("Sign up")}> Sign up now</span>
                </p>
              ) : (
                <p>
                  Already have an account?
                  <span onClick={() => setAction("Login")}> Sign in</span>
                </p>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Signup;
