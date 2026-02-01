import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Sidebar
import Sidebar from "./components/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import CreateTicket from "./pages/CreateTicket";
import Users from "./pages/Users";
import AddUser from "./pages/AddUser";
import Roles from "./pages/Roles";
import Departments from "./pages/Departments";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <Router>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        
        {/* LEFT SIDEBAR */}
        <Sidebar />

        {/* RIGHT CONTENT */}
        <div style={{ flex: 1, padding: "20px", background: "#f4f6f9" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/tickets" element={<Tickets />} />
            <Route path="/tickets/new" element={<CreateTicket />} />

            <Route path="/users" element={<Users />} />
            <Route path="/users/add" element={<AddUser />} />

            <Route path="/roles" element={<Roles />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/reports" element={<Reports />} />
            {/* ❌ Settings route removed */}
          </Routes>
        </div>

      </div>
    </Router>
  );
}
