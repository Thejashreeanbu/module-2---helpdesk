import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateTicket() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: "",
    subject: "",
    status: "Open",
    priority: "Medium",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitTicket = () => {
    if (!form.id || !form.subject) {
      alert("Fill all fields");
      return;
    }

    navigate("/tickets", { state: { newTicket: form } });
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={title}>Raise Ticket</h2>

        <input
          style={input}
          placeholder="Ticket ID"
          name="id"
          value={form.id}
          onChange={handleChange}
        />

        <input
          style={input}
          placeholder="Subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
        />

        <select
          style={input}
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
          <option>Closed</option>
        </select>

        <select
          style={input}
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <div style={{ marginTop: 15 }}>
          <button style={submitBtn} onClick={submitTicket}>
            Submit
          </button>

          <button
            style={cancelBtn}
            onClick={() => navigate("/tickets")}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */

const page = {
  display: "flex",
  justifyContent: "center",
  marginTop: "40px",
};

const card = {
  background: "#fff",
  padding: "25px",
  borderRadius: "8px",
  width: "350px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
};

const title = {
  textAlign: "center",
  marginBottom: "15px",
  color: "#0b5ed7",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

const submitBtn = {
  background: "#0b5ed7",
  color: "white",
  border: "none",
  padding: "10px 15px",
  cursor: "pointer",
  borderRadius: "5px",
};

const cancelBtn = {
  background: "#6c757d",
  color: "white",
  border: "none",
  padding: "10px 15px",
  cursor: "pointer",
  borderRadius: "5px",
  marginLeft: "10px",
};
