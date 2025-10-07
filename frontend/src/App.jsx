// File: App.jsx - Enhanced with Admin Route Protection
import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Hero from './Hero/Hero';
import Dashboard from "./pages/Dashboard";
import UserDashboard from "./pages/UserDashboard";
import EditResume from "./components/resume/[resumeId]/edit/index";
import Export from "./pages/Export";
import Header from "./components/Header/Header";
import AdminPanel from "./pages/AdminPanel";
import { loadTokensFromStorage, setAuthToken } from "./api";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ToasterProvider } from "./components/resume/components/ui/Toaster";
import { ResumeInfoProvider } from "./contexts/ResumeInfoContext";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

// Initialize tokens
const _initialTokens = loadTokensFromStorage();
if (_initialTokens?.access_token) {
  setAuthToken(_initialTokens.access_token);
}

// Protected route component
function PrivateRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading || isAuthenticated === null) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="lds-ripple text-primary">
            <div></div>
            <div></div>
          </div>
          <div className="loading-text">Checking session...</div>
        </div>
      </div>
    );
  }
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

// 🚀 NEW: Admin route protection
function AdminRoute() {
  const { isAuthenticated, isLoading, user, isAdmin } = useAuth();
  
  if (isLoading || isAuthenticated === null) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="lds-ripple text-primary">
            <div></div>
            <div></div>
          </div>
          <div className="loading-text">Checking admin access...</div>
        </div>
      </div>
    );
  }

  // Check if user is authenticated and is admin
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check admin privileges
  const hasAdminAccess = isAdmin || 
                        user?.role === 'admin' || 
                        user?.is_admin === true ||
                        user?.email === 'admin@123.com';

  if (!hasAdminAccess) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <h3 className="text-danger mb-3">🚫 Access Denied</h3>
          <p className="text-muted mb-4">You don't have administrator privileges.</p>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.href = '/dashboard'}
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return <Outlet />;
}

// Layout with Hero background and Header (for pages including edit resume)
function LayoutWithHeroAndHeader() {
  return (
    <div className="app-layout">
      <Hero />
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

// Layout with Hero but no Header (for login/register)
function LayoutWithHeroNoHeader() {
  return (
    <div className="app-layout">
      <Hero />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

// 🚀 NEW: Admin layout (no Hero, no Header - clean admin interface)
function AdminLayout() {
  return (
    <div className="admin-layout">
      <main className="admin-main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ResumeInfoProvider>
          <ToasterProvider>
            <Routes>
              {/* Public pages with Hero but no Header */}
              <Route element={<LayoutWithHeroNoHeader />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Route>

              {/* Private routes */}
              <Route element={<PrivateRoute />}>
                <Route element={<LayoutWithHeroAndHeader />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/user-dashboard" element={<UserDashboard />} />
                  <Route path="/my-resume/:id/view" element={<Export />} />
                  <Route path="/resume/:resumeId/edit" element={<EditResume />} />
                </Route>
              </Route>

              {/* 🚀 ADMIN ROUTES - Protected and Clean Layout */}
              <Route element={<AdminRoute />}>
                <Route element={<AdminLayout />}>
                  <Route path="/admin-panel" element={<AdminPanel />} />
                </Route>
              </Route>

              {/* Root redirect */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              {/* Catch all - redirect to dashboard */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </ToasterProvider>
        </ResumeInfoProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
