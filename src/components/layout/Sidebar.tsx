import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { logout } from "../../features/auth/authSlice";
import "./Sidebar.css";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", end: true },
  { to: "/owners", label: "Owners" },
  { to: "/employees", label: "Employees" },
  { to: "/vehicles", label: "Vehicles" },
  { to: "/parts", label: "Parts" },
  { to: "/services", label: "Services" },
  { to: "/service-parts", label: "Parts Used" },
  { to: "/service-requests", label: "Booking Requests" },
  { to: "/analytics", label: "Analytics" },
];

export default function Sidebar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const username = useAppSelector((state) => state.auth.username);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__brand-mark">GMS</span>
        <span className="sidebar__brand-name">Garage Manager</span>
      </div>
      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              "sidebar__link" + (isActive ? " sidebar__link--active" : "")
            }
          >
            {item.label}
          </NavLink>
          
        ))}
        
      </nav>
      <div className="sidebar__footer">
        {username && <div className="sidebar__user mono">Signed in as {username}</div>}
        <button className="sidebar__logout" onClick={handleLogout}>
          <LogOut size={13} /> Log out
        </button>
        <a href="/" className="sidebar__public-link">
          ← View public site
        </a>
        <div>Connected to GMS database</div>
      </div>
    </aside>
  );
}