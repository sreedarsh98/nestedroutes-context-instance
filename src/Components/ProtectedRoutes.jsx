import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/Authcontext';

const ProtectedRoutes = ({ redirectPath  = '/login', children }) => {
  const { user } = useAuth()
  if (!user) {
    return <Navigate to={redirectPath } replace />
  }
  return children ? children : <Outlet/>
}

export default ProtectedRoutes