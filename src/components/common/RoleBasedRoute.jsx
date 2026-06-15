import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function RoleBasedRoute({ children, allowedRoles }) {
  const { user } = useSelector((state) => state.auth);

  if (!user || !allowedRoles.includes(user.accountType)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}