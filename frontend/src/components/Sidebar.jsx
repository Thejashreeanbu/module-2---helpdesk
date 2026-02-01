import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Helpdesk</h2>

      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "nav active" : "nav"
        }
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/tickets"
        className={({ isActive }) =>
          isActive ? "nav active" : "nav"
        }
      >
        Tickets
      </NavLink>

      <NavLink
        to="/users"
        className={({ isActive }) =>
          isActive ? "nav active" : "nav"
        }
      >
        Users
      </NavLink>

      <NavLink
        to="/roles"
        className={({ isActive }) =>
          isActive ? "nav active" : "nav"
        }
      >
        Roles
      </NavLink>

      <NavLink
        to="/departments"
        className={({ isActive }) =>
          isActive ? "nav active" : "nav"
        }
      >
        Departments
      </NavLink>

      <NavLink
        to="/reports"
        className={({ isActive }) =>
          isActive ? "nav active" : "nav"
        }
      >
        Reports
      </NavLink>

      <NavLink to="/logout" className="nav logout">
        Logout
      </NavLink>
    </aside>
  );
}
