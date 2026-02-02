import { Navigate, Outlet } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { Roles, UserToken } from '../types';

export const ProtectedRoute = ({ role = 'admin' }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to='/login' replace />;

  const user = jwtDecode<UserToken>(token);
  if (!user) {
    return <Navigate to='/login' replace />;
  }

  if (role === Roles.ADMIN) {
    if (user.role !== role) return <Navigate to='/login' replace />;
  }

  if (user.role === Roles.USER) {
    if (user.role !== role) return <Navigate to='/login' replace />;
  }

  return <Outlet />;
};
