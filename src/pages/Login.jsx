import React, { Component } from "react";
import api from "../services/api";

class Login extends Component {
  constructor(props) {
    super(props);
    console.log(props)

    this.state = {
      email: "",
      password: "",
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleLogin = async (e) => {
    e.preventDefault();

    const { email, password } = this.state;

    try {
     // const res = await api.post("/api/auth/login", { email, password });

      // Save token
      // localStorage.setItem("token", res.data.token);

      // alert("Login successful!");

      window.location.href = "/employees"; // redirect
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  render() {
    const { email, password } = this.state;

    return (
      <div style={{ width: "300px", margin: "80px auto" }}>
        <h2>Login</h2>

        <form onSubmit={this.handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
            required
            style={{ width: "100%", marginBottom: 10, padding: 8 }}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={this.handleChange}
            required
            style={{ width: "100%", marginBottom: 10, padding: 8 }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: 10,
              background: "black",
              color: "white",
              border: "none",
            }}
          >
            Login
          </button>
        </form>

        
      </div>
    );
  }
}

export default Login;
