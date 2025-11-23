import React, { Component } from "react";
import api from "../services/api";

class TeamForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: props.team ? props.team.name : "",
    };
  }

  handleChange = (e) => {
    this.setState({ name: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { name } = this.state;

    try {
      if (this.props.team) {
        await api.put(`/teams/${this.props.team.id}`, { name });
        alert("Team updated!");
      } else {
        await api.post("/teams", { name });
        alert("Team created!");
      }

      this.props.onClose();
    } catch (err) {
      console.error("Team save error:", err);
      alert("Failed to save team");
    }
  };

  render() {
    const { name } = this.state;
    const isEdit = !!this.props.team;

    return (
      <div style={{ padding: "20px", background: "#f2f2f2", marginTop: "20px" }}>
        <h3>{isEdit ? "Edit Team" : "Add Team"}</h3>

        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: "10px" }}>
            <label>Team Name:</label><br />
            <input
              type="text"
              value={name}
              onChange={this.handleChange}
              required
            />
          </div>

          <button type="submit">{isEdit ? "Update" : "Create"}</button>

          <button
            type="button"
            style={{ marginLeft: "10px" }}
            onClick={this.props.onClose}
          >
            Cancel
          </button>
        </form>
      </div>
    );
  }
}

export default TeamForm;
