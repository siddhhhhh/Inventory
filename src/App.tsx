"use client";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import History from "./pages/History";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        {/* Add basename if deployed in subdirectory (e.g., "/app") */}
        <Router>
          <Toaster position="top-right" />
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
              }
            />
            <Route
              path="/inventory"
              element={
          <ProtectedRoute>
            <Inventory />
          </ProtectedRoute>
              }
            />
            <Route
              path="/history"
              element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
              }
            />
            <Route
              path="/reports"
              element={
          <ProtectedRoute roles={["admin", "manager"]}>
            <Reports />
          </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
              }
            />

            {/* 404 Catch-all (MUST BE LAST) */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;