import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Task 3: Redirect unauthenticated users to login, preserving the target route
function ProtectedRoute({ children }) {
  const { user }   = useAuth();
  const location   = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;
