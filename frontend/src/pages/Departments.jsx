import { useState } from "react";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const saveDepartment = () => {
    if (!form.name || !form.description) {
      alert("Fill all fields");
      return;
    }

    setDepartments([...departments, form]);

    setForm({ name: "", description: "" });
    setShowForm(false);
  };

  const deleteDept = (index) => {
    setDepartments(departments.filter((_, i) => i !== index));
  };

  const showDetails = (dept) => {
    alert(
      `Department: ${dept.name}\nDescription: ${dept.description}`
    );
  };

  return (
    <div className="page">
      <h2>Departments</h2>

      <button
        className="btn primary"
        onClick={() => setShowForm(true)}
      >
        + Add Department
      </button>

      {/* Vertical Add Form */}
      {showForm && (
        <div className="form-box">
          <h3>Add Department</h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              width: "300px",
            }}
          >
            <input
              name="name"
              placeholder="Department Name"
              value={form.name}
              onChange={handleChange}
              style={inputStyle}
            />

            <textarea
              name="description"
              placeholder="Department Description"
              value={form.description}
              onChange={handleChange}
              style={inputStyle}
            />

            <div>
              <button className="btn success" onClick={saveDepartment}>
                Save
              </button>

              <button
                className="btn"
                style={{ marginLeft: "10px" }}
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Departments Table */}
      <table className="table">
        <thead style={{ background: "#0d6efd", color: "white" }}>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {departments.length === 0 ? (
            <tr>
              <td colSpan="3" align="center">
                No Departments Added
              </td>
            </tr>
          ) : (
            departments.map((dept, index) => (
              <tr key={index}>
                <td>{dept.name}</td>
                <td>{dept.description}</td>
                <td>
                  <button
                    className="btn"
                    onClick={() => showDetails(dept)}
                  >
                    Details
                  </button>

                  <button
                    className="btn danger"
                    style={{ marginLeft: "8px" }}
                    onClick={() => deleteDept(index)}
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

const inputStyle = {
  padding: "8px",
  width: "100%",
};
