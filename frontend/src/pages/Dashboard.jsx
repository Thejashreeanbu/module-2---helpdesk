import { useState } from "react";
import { Link } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  const [tickets] = useState([1, 2, 3, 4, 5]);
  const [users] = useState([1, 2, 3]);
  const [roles] = useState([1, 2]);
  const [departments] = useState([1, 2]);
  const [reports] = useState([1]);

  const chartData = [
    { name: "Tickets", value: tickets.length },
    { name: "Users", value: users.length },
    { name: "Roles", value: roles.length },
    { name: "Departments", value: departments.length },
    { name: "Reports", value: reports.length },
  ];

  const COLORS = ["#1e6bd6", "#00b894", "#fdcb6e", "#e84393", "#d63031"];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={title}>Helpdesk Dashboard</h1>

      {/* MAIN GRID */}
      <div style={grid}>
        {/* Activity Graph */}
        <div style={card}>
          <h3>Activity Graph</h3>
          <BarChart width={450} height={260} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value">
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </div>

        {/* System Overview */}
        <div style={card}>
          <h3>System Overview</h3>
          <PieChart width={350} height={260}>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius={90}
              dataKey="value"
              label
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        {/* Notification Panel */}
        <div style={card}>
          <h3>Notification Panel</h3>
          <ul style={list}>
            <li>🔔 New Ticket Assigned</li>
            <li>🔄 Ticket Status Updated</li>
            <li>💬 User Replied</li>
          </ul>
        </div>

        {/* Priority & SLA */}
        <div style={card}>
          <h3>Priority & SLA Alerts</h3>
          <ul style={list}>
            <li>🔴 5 Overdue Tickets</li>
            <li>🟠 2 High Priority Pending</li>
            <li>🟣 1 SLA Breached</li>
          </ul>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ ...card, marginTop: "30px" }}>
        <h3>Quick Actions</h3>
        <div style={actions}>
          <Link to="/tickets"><button style={btn}>+ New Ticket</button></Link>
          <Link to="/users"><button style={btn}>Add User</button></Link>
          <Link to="/roles"><button style={btn}>Manage Roles</button></Link>
          <Link to="/settings"><button style={btn}>Settings</button></Link>
        </div>
      </div>
    </div>
  );
}

/* STYLES */
const title = {
  textAlign: "center",
  color: "#1e6bd6",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};

const list = {
  listStyle: "none",
  padding: 0,
  lineHeight: "30px",
};

const actions = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap",
};

const btn = {
  background: "#1e6bd6",
  color: "#fff",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer",
};