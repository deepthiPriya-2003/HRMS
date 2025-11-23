import React, { Component } from "react";

class EmployeeForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      id: null,
      name: "",
      role: "",
      email: "",
    };
  }

  componentDidUpdate(prevProps) {
    
    if (
      this.props.editingEmployee &&
      this.props.editingEmployee !== prevProps.editingEmployee
    ) {
      const { id, name, role, email } = this.props.editingEmployee;
      this.setState({ id, name, role, email });
    }
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    const { id, name, role, email } = this.state;

    if (id) {
      // UPDATE
      this.props.onUpdate({ id, name, role, email });
    } else {
      // CREATE
      this.props.onCreate({ name, role, email });
    }

    // Reset form
    this.setState({ id: null, name: "", role: "", email: "" });
  };

  render() {
    const { id, name, role, email } = this.state;

    return (
      <div style={{ marginBottom: 20 }}>
        <h3>{id ? "Edit Employee" : "Add Employee"}</h3>

        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Employee Name"
            value={name}
            onChange={this.handleChange}
            required
            style={{ padding: 8, marginRight: 10 }}
          />

          <input
            type="text"
            name="role"
            placeholder="Role"
            value={role}
            onChange={this.handleChange}
            required
            style={{ padding: 8, marginRight: 10 }}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
            required
            style={{ padding: 8, marginRight: 10 }}
          />

          <button
            type="submit"
            style={{
              padding: "8px 12px",
              background: id ? "blue" : "green",
              color: "white",
              border: "none",
            }}
          >
            {id ? "Update" : "Create"}
          </button>
        </form>
      </div>
    );
  }
}

export default EmployeeForm;
