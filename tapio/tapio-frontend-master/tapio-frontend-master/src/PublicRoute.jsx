
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Loading from "./admin/Loading";

const PublicRoute = ({ children }) => {
  const { user } = useSelector((state) => state.users.auth);
  const loading = useSelector((state) => state.users.loading.fetchMe);

  if (loading) return <Loading />;

  if (user?.role === "admin") return <Navigate to="/admin" replace />;

  return children;
};

export default PublicRoute;
