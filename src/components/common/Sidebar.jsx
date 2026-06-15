import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../services/oprations/authAPI";
import {
  FaTachometerAlt,
  FaUsers,
  FaCalendarCheck,
  FaUmbrellaBeach,
  FaClipboardList,
  FaDollarSign,
  FaChartLine,
  FaUser,
} from "react-icons/fa";

const Sidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.profile);

  const isAdmin = user?.accountType === "Admin";

  const adminLinks = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FaTachometerAlt /> },
    { name: "Employees", path: "/admin/employees", icon: <FaUsers /> },
    { name: "Attendance", path: "/admin/attendance", icon: <FaCalendarCheck /> },
    { name: "Leave Management", path: "/admin/leaves", icon: <FaUmbrellaBeach /> },
    { name: "Submissions", path: "/admin/submissions", icon: <FaClipboardList /> },
    { name: "Payroll", path: "/admin/payroll", icon: <FaDollarSign /> },
    { name: "Analytics", path: "/admin/analytics", icon: <FaChartLine /> },
    { name: "Profile", path: "/admin/profile", icon: <FaUser /> },
  ];

  const employeeLinks = [
    { name: "Dashboard", path: "/employee/dashboard", icon: <FaTachometerAlt /> },
    { name: "Attendance", path: "/employee/attendance", icon: <FaCalendarCheck /> },
    { name: "Breaks", path: "/employee/breaks", icon: <FaClipboardList /> },
    { name: "Apply Leave", path: "/employee/apply-leave", icon: <FaUmbrellaBeach /> },
    { name: "My Leaves", path: "/employee/my-leaves", icon: <FaUmbrellaBeach /> },
    { name: "My Submissions", path: "/employee/submissions", icon: <FaClipboardList /> },
    { name: "Payroll", path: "/employee/payroll", icon: <FaDollarSign /> },
    { name: "Profile", path: "/employee/profile", icon: <FaUser /> },
  ];

  const links = isAdmin ? adminLinks : employeeLinks;

  return (
    <aside className="flex h-screen w-64 flex-col bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-xl">
      {/* Logo */}
      <div className="border-b border-slate-700 py-6 text-center">
        <h1 className="text-2xl font-extrabold tracking-wide text-blue-400">
          Alice HRM
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto p-4">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            {link.icon} {link.name}
          </NavLink>
        ))}
      </nav>

      {/* User Info */}
      <div className="border-t border-slate-700 p-4">
        <div className="mb-4">
          <h3 className="font-semibold text-white">
            {user?.firstName} {user?.lastName}
          </h3>
          <p className="text-sm text-slate-400">{user?.accountType}</p>
        </div>

        <button
          onClick={() => dispatch(logout(navigate))}
          className="w-full rounded-lg bg-red-500 px-4 py-3 font-medium transition-all duration-300 hover:bg-red-600 shadow-md"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
