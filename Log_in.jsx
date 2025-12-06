import { useState } from "react";
import { NavLink } from "react-router";

export const Log_in = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const handleSubmit = (e) => {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (user) {
    localStorage.setItem("user", JSON.stringify(user)); // save logged in user
    alert("Login successful!");
    window.location.href = "/dashboard";
  } else {
    alert("Invalid email or password");
  }
};

  return (
    <div className="form-container">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email Address:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button id="submit" type="submit">
          Sign In
        </button>
        <p className="form-link">
          Don't have an account? <NavLink to="/sign-up">Sign Up</NavLink>
        </p>
      </form>
    </div>
  );
};
