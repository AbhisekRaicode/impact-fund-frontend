// src/App.js - Updated & Cleaned (Navbar hidden on auth pages, proper layout nesting)
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout & Components
import AppLayout from './layouts/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Unauthorized from './pages/Unauthorized';

// Creator Pages
import CreatorDashboard from './pages/CreatorDashboard';
import ProjectSubmission from './pages/ProjectSubmission';
import ProjectDetails from './pages/ProjectDetails';

// Investor Pages
import InvestorDashboard from './pages/InvestorDashboard';
import InvestorProjectDetails from './pages/InvestorProjectDetails';
import InvestmentInquiry from './pages/InvestmentInquiry';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Routes>
      {/* Public routes – no layout/Navbar */}
      <Route path="/login" element={<Login />} />
      <Route path="/register/:role" element={<Register />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/" element={<Login />} /> {/* root redirects to login */}

      {/* All protected routes wrapped in AppLayout (with Navbar) */}
      <Route element={<AppLayout />}>
        {/* Creator Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['project-creator']} />}>
          <Route path="/creator/dashboard" element={<CreatorDashboard />} />
          <Route path="/creator/project/submit" element={<ProjectSubmission />} />
          <Route path="/creator/project/:id" element={<ProjectDetails />} />
        </Route>

        {/* Investor Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['investor']} />}>
          <Route path="/investor/dashboard" element={<InvestorDashboard />} />
          <Route path="/investor/project/:id" element={<InvestorProjectDetails />} />
          <Route path="/investor/inquiry/:id" element={<InvestmentInquiry />} />
        </Route>

        {/* Admin Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>

        {/* Catch-all for any unmatched protected path → redirect to login */}
        <Route path="*" element={<Login />} />
      </Route>

      {/* Global catch-all (should rarely hit) */}
      <Route path="*" element={<Login />} />
    </Routes>
  );
}

export default App;