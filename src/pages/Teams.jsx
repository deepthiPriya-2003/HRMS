import React, { Component } from "react";
import api from "../services/api";
import TeamForm from "../components/TeamForm";

class Teams extends Component {
  constructor(props) {
    super(props);

    this.state = {
      teams: [],
      showForm: false,
      editTeam: null,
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
      console.error("Failed to load teams:", err);
     // alert("Error loading teams");
    }
  };

  handleAdd = () => {
    this.setState({ showForm: true, editTeam: null });
  };

  handleEdit = (team) => {
    this.setState({ showForm: true, editTeam: team });
  };

  handleDelete = async (id) => {
    if (!window.confirm("Delete this team?")) return;

    try {
      await api.delete(`/teams/${id}`);
      this.fetchTeams();
    } catch (err) {
      console.error("Delete team error:", err);
     // alert("Failed to delete team");
    }
  };

  handleFormClose = () => {
    this.setState({ showForm: false, editTeam: null });
    this.fetchTeams();
  };

  render() {
    const { teams, showForm, editTeam } = this.state;

    return (
      <div style={{ padding: "20px" }}>
        <h2>Teams</h2>

        <button onClick={this.handleAdd}>+ Add Team</button>

        {showForm && (
          <TeamForm team={editTeam} onClose={this.handleFormClose} />
        )}

        <table
          border="1"
          cellPadding="10"
          style={{ width: "70%", marginTop: "20px", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Team Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {teams.map((t) => (
              <tr key={t.id}>
                <td>{t.name}</td>
                <td>
                  <button onClick={() => this.handleEdit(t)}>Edit</button>

                  <button
                    onClick={() => this.handleDelete(t.id)}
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

export default Teams;
