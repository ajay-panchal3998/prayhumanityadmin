import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { store } from '../../redux/store';

const ProtectedRoute = () => {
    const token = store?.getState()?.Token?.token;
    return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;