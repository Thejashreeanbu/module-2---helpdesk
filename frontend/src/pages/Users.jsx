import { useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update User
  const handleAdd = () => {
    if (!form.name || !form.email || !form.role) {
      alert("Fill all fields");
      return;
    }

    if (editIndex !== null) {
      const updated = [...users];
      updated[editIndex] = form;
      setUsers(updated);
      setEditIndex(null);
    } else {
      setUsers([...users, form]);
    }

    setForm({
      name: "",
      email: "",
      role: "",
      status: "Active",
    });

    setShowForm(false);
  };

  const handleDelete = (index) => {
    const updated = users.filter((_, i) => i !== index);
    setUsers(updated);
  };

  const handleEdit = (index) => {
    setForm(users[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleView = (user) => {
    alert(
      `Name: ${user.name}
Email: ${user.email}
Role: ${user.role}
Status: ${user.status}`
    );
  };

  return (
    <div className="page">
      <h2>Users</h2>

      <button
        className="btn primary"
        onClick={() => setShowForm(true)}
      >
        + Add User
      </button>

      {/* Vertical Form */}
      {showForm && (
        <div
          className="form-box"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "300px",
            marginTop: "15px",
          }}
        >
          <h3>{editIndex !== null ? "Edit User" : "Add User"}</h3>

          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email ID"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="role"
            placeholder="Role"
            value={form.role}
            onChange={handleChange}
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <div style={{ display: "flex", gap: "10px" }}>
            <button className="btn success" onClick={handleAdd}>
              Add
            </button>

            <button
              className="btn"
              onClick={() => {
                setShowForm(false);
                setEditIndex(null);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <table className="table" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5" align="center">
                No Users Added
              </td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>
                <td>
                  <button
                    className="btn"
                    onClick={() => handleView(user)}
                  >
                    View
                  </button>

                  <button
                    className="btn warning"
                    style={{ marginLeft: "5px" }}
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn danger"
                    style={{ marginLeft: "5px" }}
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
