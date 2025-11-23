import React, { Component } from "react";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";

class Employees extends Component {
  constructor(props) {
    super(props);
    this.state = {
      employees: [],
      showForm: false,
      editEmployee: null,
    };
  }

  componentDidMount() {
    this.fetchEmployees();
  }

  fetchEmployees = async () => {
    try {
      const res = await api.get("/api/employees");
      this.setState({ employees: res.data });
    } catch (err) {
      console.error("Fetch employees error:", err);
      // alert("Failed to load employees.");
    }
  };

  // CREATE employee
  handleCreate = async (employee) => {
    try {
      await api.post("/api/employees", employee);
      this.handleFormClose();
    } catch (err) {
      console.error("Create error:", err);
      // alert("Failed to create employee.");
    }
  };

  // UPDATE employee
  handleUpdate = async (employee) => {
    try {
      await api.put(`/api/employees/${employee.id}`, employee);
      this.handleFormClose();
    } catch (err) {
      console.error("Update error:", err);
      // alert("Failed to update employee.");
    }
  };

  handleAdd = () => {
    this.setState({ showForm: true, editEmployee: null });
  };

  handleEdit = (emp) => {
    this.setState({ showForm: true, editEmployee: emp });
  };

  handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await api.delete(`/api/employees/${id}`);
      this.fetchEmployees();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete employee.");
    }
  };

  handleFormClose = () => {
    this.setState({ showForm: false, editEmployee: null });
    this.fetchEmployees();
  };

  render() {
    const { employees, showForm, editEmployee } = this.state;

    return (
      <div style={{ padding: "20px" }}>
        <h2>Employees</h2>

        <button onClick={this.handleAdd}>+ Add Employee</button>

        {showForm && (
          <EmployeeForm
            editingEmployee={editEmployee}
            onCreate={this.handleCreate}
            onUpdate={this.handleUpdate}
            onClose={this.handleFormClose}
          />
        )}

        <table
          border="1"
          cellPadding="10"
          style={{ marginTop: "20px", width: "80%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.email}</td>

                <td>
                  <button onClick={() => this.handleEdit(emp)}>Edit</button>
                  <button
                    onClick={() => this.handleDelete(emp.id)}
                    style={{ marginLeft: "10px", color: "red" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default Employees;
