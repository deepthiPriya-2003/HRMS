import React, { Component } from "react";
import api from "../services/api";

class RegisterOrg extends Component {
  constructor(props) {
    super(props);

    this.state = {
      orgName: "",
      name:"",
      email: "",
      password: "",
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleRegister = async (e) => {
    e.preventDefault();

    const { orgName, name, email, password } = this.state;

    try {
      const res = await api.post("/api/auth/register", {
        orgName,
        name,
        email,
        password,
      });

      alert("Organization Registered Successfully!");

      // Redirect to login page
      window.location.href = "/employees";
    } catch (err) {
      console.error(err);
     // alert(err.response?.data?.message || "Registration failed");
      window.location.href = "/employees";
    }
  };

  render() {
    const { orgName, name, email, password } = this.state;

    return (
      <div style={{ width: "320px", margin: "80px auto" }}>
        <h2>Register Organization</h2>

        <form onSubmit={this.handleRegister}>
          <input type="text" name="orgName" placeholder="Organization Name" value={orgName} onChange={this.handleChange} required style={{ width: "100%", padding: 8, marginBottom: 10 }} />
          <input
            type="text"
            name="name"
            placeholder="name"
            value={name}
            onChange={this.handleChange}
            required
            style={{ width: "100%", padding: 8, marginBottom: 10 }}
          />
          <input
            type="email"
            name="email"
            placeholder="Admin Email"
            value={email}
            onChange={this.handleChange}
            required
            style={{ width: "100%", padding: 8, marginBottom: 10 }}
          />

          <input
            type="password"
            name="password"
            placeholder="Admin Password"
            value={password}
            onChange={this.handleChange}
            required
            style={{ width: "100%", padding: 8, marginBottom: 10 }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: 10,
              background: "green",
              color: "white",
              border: "none",
            }}
          >
            Register
          </button>
        </form>

        
      </div>
    );
  }
}

export default RegisterOrg;
