import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Tickets() {
  const location = useLocation();
  const [tickets, setTickets] = useState([
    { id: "#101", subject: "Login Issue", status: "Open", priority: "High" },
    { id: "#102", subject: "Password Reset", status: "In Progress", priority: "Medium" },
  ]);

  // Receive new ticket from form page
  useEffect(() => {
    if (location.state?.newTicket) {
      setTickets([...tickets, location.state.newTicket]);
    }
  }, [location.state]);

  return (
    <div>
      <h1>Tickets</h1>

      <Link to="/tickets/new">
        <button style={btn}>+ Raise Ticket</button>
      </Link>

      <table style={table} border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((t, i) => (
            <tr key={i}>
              <td>{t.id}</td>
              <td>{t.subject}</td>
              <td>{t.status}</td>
              <td>{t.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const btn = {
  background: "#0b5ed7",
  color: "white",
  padding: "10px 15px",
  border: "none",
  marginBottom: "20px",
  cursor: "pointer",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};
