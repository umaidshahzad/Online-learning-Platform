import { useState } from "react";
import { NavLink } from "react-router";

export const Sign_up = () => {
  const initial_data = {
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  };

  const [user_data, setUserData] = useState(initial_data);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setUserData({ ...user_data, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user_data.password !== user_data.confirm_password) {
      alert("Passwords do not match !!");
      return;
    }

    // ✅ Get existing users safely
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // ✅ Check if email already exists
    const userExists = users.find((u) => u.email === user_data.email);
    if (userExists) {
      alert("Email already registered!");
      return;
    }

    // ✅ Save new user
    users.push({
      name: user_data.name,
      email: user_data.email,
      password: user_data.password,
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("User registered successfully!");
    setUserData(initial_data); // reset form
  };

  return (
    <div className="form-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name:</label>
        <input
          type="text"
          id="name"
          value={user_data.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address:</label>
        <input
          type="email"
          id="email"
          value={user_data.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={user_data.password}
          onChange={handleChange}
          required
        />

        <label htmlFor="confirm_password">Confirm Password:</label>
        <input
          type="password"
          id="confirm_password"
          value={user_data.confirm_password}
          onChange={handleChange}
          required
        />

        <button id="submit" type="submit">
          Sign Up
        </button>
        <p className="form-link">
          Already have an account? <NavLink to="/log-in">Sign In</NavLink>
        </p>
      </form>
    </div>
  );
};
