import React, { Component } from "react";
import api from "../services/api";

class EmployeeForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: props.employee ? props.employee.name : "",
      role: props.employee ? props.employee.role : "",
      salary: props.employee ? props.employee.salary : "",
      teamId: props.employee ? props.employee.teamId : "",
      teams: [],
    };
  }

  componentDidMount() {
    this.fetchTeams();
  }

  fetchTeams = async () => {
    try {
      const res = await api.get("/teams");
      this.setState({ teams: res.data });
    } catch (err) {
      console.error("Failed to load teams", err);
    }
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { name, role, salary, teamId } = this.state;

    const payload = { name, role, salary, teamId: teamId || null };

    try {
      if (this.props.employee) {
        // Update
        await api.put(`/employees/${this.props.employee.id}`, payload);
        alert("Employee updated!");
      } else {
        // Create
        await api.post("/employees", payload);
        alert("Employee added!");
      }

      this.props.onClose(); 
    } catch (err) {
      console.error("Save employee error:", err);
      alert("Failed to save employee");
    }
  };

  render() {
    const { name, role, salary, teamId, teams } = this.state;
    const isEdit = !!this.props.employee;

    return (
      <div style={{ padding: "20px", background: "#f9f9f9", marginTop: "20px" }}>
        <h3>{isEdit ? "Edit Employee" : "Add Employee"}</h3>

        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: "10px" }}>
            <label>Name:</label><br />
            <input
              type="text"
              name="name"
              value={name}
              onChange={this.handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Role:</label><br />
            <input
              type="text"
              name="role"
              value={role}
              onChange={this.handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Salary:</label><br />
            <input
              type="number"
              name="salary"
              value={salary}
              onChange={this.handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Team:</label><br />
            <select name="teamId" value={teamId || ""} onChange={this.handleChange}>
              <option value="">No Team</option>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <button type="submit">
            {isEdit ? "Update Employee" : "Add Employee"}
          </button>

          <button type="button" onClick={this.props.onClose} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </form>
      </div>
    );
  }
}

export default EmployeeForm;
