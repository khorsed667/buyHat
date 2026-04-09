import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = () => {
  const { currentUser } = useAuth();
  
  if (currentUser === undefined) return null; // Or a loading spinner

  return currentUser && currentUser.userRole === 'admin' ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AdminRoute;
