import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function PublicRoute() {
  const { isAuthenticated, ready } = useAuth();

  if (!ready) {
    return <div className="loading-state">Loading session...</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
}
