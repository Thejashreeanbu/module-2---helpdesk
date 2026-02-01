import { useState } from "react";

export default function Roles() {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: "Administrator",
      description: "Has full access and control",
    },
    {
      id: 2,
      name: "Agent",
      description: "Handles and resolves tickets",
    },
    {
      id: 3,
      name: "Manager",
      description: "Oversees agents and tickets",
    },
    {
      id: 4,
      name: "End User",
      description: "Can submit and track tickets",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  // Add or Update Role
  const saveRole = () => {
    if (!roleName || !description) return;

    if (editId !== null) {
      // Update role
      const updated = roles.map((r) =>
        r.id === editId
          ? { ...r, name: roleName, description }
          : r
      );
      setRoles(updated);
    } else {
      // Add new role
      const newRole = {
        id: roles.length + 1,
        name: roleName,
        description,
      };
      setRoles([...roles, newRole]);
    }

    resetForm();
  };

  // Edit Role
  const editRole = (role) => {
    setRoleName(role.name);
    setDescription(role.description);
    setEditId(role.id);
    setShowForm(true);
  };

  // Delete Role
  const deleteRole = (id) => {
    const filtered = roles.filter((r) => r.id !== id);
    setRoles(filtered);
  };

  // Reset form
  const resetForm = () => {
    setRoleName("");
    setDescription("");
    setEditId(null);
    setShowForm(false);
  };

  return (
    <div style={container}>
      {/* Header */}
      <div style={header}>
        <h2 style={title}>Roles</h2>

        <button
          style={addBtn}
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Role
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={formBox}>
          <h3>{editId ? "Edit Role" : "Add Role"}</h3>

          <label>Role Name</label>
          <input
            style={input}
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
          />

          <label>Description</label>
          <textarea
            style={input}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div style={{ marginTop: 15 }}>
            <button style={saveBtn} onClick={saveRole}>
              {editId ? "Update" : "Add"}
            </button>

            <button style={cancelBtn} onClick={resetForm}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <table style={table}>
        <thead style={tableHead}>
          <tr>
            <th>Role</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {roles.map((role) => (
            <tr key={role.id}>
              <td>{role.name}</td>
              <td>{role.description}</td>
              <td>
                <button
                  style={actionBtn}
                  onClick={() => editRole(role)}
                >
                  Edit
                </button>

                <button
                  style={deleteBtn}
                  onClick={() => deleteRole(role.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>Showing {roles.length} Roles</p>
    </div>
  );
}

/* ---------- Styles ---------- */

const container = { padding: "20px" };

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const title = { color: "#0b5ed7" };

const addBtn = {
  background: "#0b5ed7",
  color: "white",
  padding: "8px 15px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const formBox = {
  marginTop: "20px",
  marginBottom: "20px",
  padding: "15px",
  background: "#f4f6f9",
  borderRadius: "8px",
  maxWidth: "400px",
  display: "flex",
  flexDirection: "column",
};

const input = {
  marginBottom: "10px",
  padding: "8px",
  borderRadius: "4px",
  border: "1px solid #ccc",
};

const saveBtn = {
  background: "#198754",
  color: "white",
  padding: "8px 15px",
  border: "none",
  marginRight: "10px",
  borderRadius: "5px",
  cursor: "pointer",
};

const cancelBtn = {
  background: "#dc3545",
  color: "white",
  padding: "8px 15px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const tableHead = {
  background: "#0b5ed7",
  color: "white",
};

const actionBtn = {
  marginRight: "5px",
  padding: "5px 10px",
};

const deleteBtn = {
  padding: "5px 10px",
  background: "red",
  color: "white",
  border: "none",
};
