import React from 'react';
import Sidebar from '../../Components/Sidebar';
import Nav from '../../Components/Nav';
import { Outlet } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <div>
        <Sidebar />
      </div>
      {/* Main content */}
      <div style={{ flex: 1 }}>
        <Nav />
        <div style={{ padding: '20px' }}>
          <Outlet /> {/* Nested routes render here */}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
