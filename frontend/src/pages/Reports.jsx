import { useState } from "react";

export default function Reports() {
  const [showFilter, setShowFilter] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [reports, setReports] = useState([]);

  const [form, setForm] = useState({
    id: "",
    subject: "",
    department: "",
    priority: "",
    status: "",
    agent: "",
    created: "",
    resolved: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const addReport = () => {
    if (!form.id || !form.subject) {
      alert("Fill required details");
      return;
    }

    setReports([...reports, form]);

    setForm({
      id: "",
      subject: "",
      department: "",
      priority: "",
      status: "",
      agent: "",
      created: "",
      resolved: "",
    });

    setShowAddForm(false);
  };

  return (
    <div className="page">
      <h2>Reports</h2>

      {/* Buttons */}
      <div style={{ marginBottom: "15px" }}>
        <button
          className="btn primary"
          onClick={() => setShowFilter(!showFilter)}
        >
          Filter Report
        </button>

        <button
          className="btn success"
          style={{ marginLeft: "10px" }}
          onClick={() => setShowAddForm(true)}
        >
          Generate Report
        </button>
      </div>

      {/* Filter Section */}
      {showFilter && (
        <div className="form-box">
          <h3>Filter Reports</h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 300 }}>
            <input type="date" />
            <input type="date" />

            <select>
              <option>Status</option>
              <option>Open</option>
              <option>Closed</option>
              <option>Resolved</option>
            </select>

            <select>
              <option>Priority</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select>
              <option>Department</option>
              <option>IT</option>
              <option>HR</option>
              <option>Finance</option>
            </select>
          </div>
        </div>
      )}

      {/* Add Report Form */}
      {showAddForm && (
        <div className="form-box">
          <h3>Add Report Details</h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <input name="id" placeholder="Ticket ID" value={form.id} onChange={handleChange} />
            <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
            <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
            <input name="priority" placeholder="Priority" value={form.priority} onChange={handleChange} />
            <input name="status" placeholder="Status" value={form.status} onChange={handleChange} />
            <input name="agent" placeholder="Agent" value={form.agent} onChange={handleChange} />
            <input type="date" name="created" value={form.created} onChange={handleChange} />
            <input type="date" name="resolved" value={form.resolved} onChange={handleChange} />

            <div>
              <button className="btn success" onClick={addReport}>
                Add
              </button>

              <button
                className="btn danger"
                style={{ marginLeft: 10 }}
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Table */}
      <div className="form-box">
        <h3>Report Details</h3>

        <table className="table">
          <thead style={{ background: "#0d6efd", color: "white" }}>
            <tr>
              <th>Ticket ID</th>
              <th>Subject</th>
              <th>Department</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Agent</th>
              <th>Created</th>
              <th>Resolved</th>
            </tr>
          </thead>

          <tbody>
            {reports.length === 0 ? (
              <tr>
                <td colSpan="8" align="center">
                  No Reports Generated
                </td>
              </tr>
            ) : (
              reports.map((r, i) => (
                <tr key={i}>
                  <td>{r.id}</td>
                  <td>{r.subject}</td>
                  <td>{r.department}</td>
                  <td>{r.priority}</td>
                  <td>{r.status}</td>
                  <td>{r.agent}</td>
                  <td>{r.created}</td>
                  <td>{r.resolved}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <p>Showing {reports.length} Records</p>
      </div>
    </div>
  );
}
