import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import TeamList from './components/TeamList';
import TeamPlans from './components/TeamPlans';
import CreateTask from './components/CreateTask';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/teams" element={<ProtectedRoute><TeamList /></ProtectedRoute>} />
              <Route path="/team/:teamId" element={<ProtectedRoute><TeamPlans /></ProtectedRoute>} />
              <Route path="/team/:teamId/create" element={<ProtectedRoute><CreateTask /></ProtectedRoute>} />
              <Route path="/" element={<Navigate to="/teams" replace />} />
            </Routes>
          </div>
        </Router>
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;