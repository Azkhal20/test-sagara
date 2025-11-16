import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import './App.css'

function App() {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  return (
      <BrowserRouter>
        <Routes>
          <Route 
            path="/login"
            element={!isAuthenticated ? <LoginPage /> : <Navigate to="/dashboard" />}
          />
          <Route 
            path="/dashboard" 
            element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" />}
          />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App
