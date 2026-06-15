import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const RoleBasedRoute = ({ children, allowedRoles }) => {
  const user = useSelector((state) => state.auth.user);

  const storedUser = localStorage.getItem("user");

  const currentUser = user || (storedUser ? JSON.parse(storedUser) : null);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(currentUser.accountType)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RoleBasedRoute;