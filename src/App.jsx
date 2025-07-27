import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import './styles/global.css'
import Login from './pages/Login'
import HomePage from './pages/HomePage'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="loading-spinner">Loading...</div>
  }

  return (
    <div className="App">
      <Routes>
        {/* Public route - only login page if not authenticated */}
        <Route 
          path="/login" 
          element={!user ? <Login /> : <Navigate to="/" replace />} 
        />
        
        {/* Protected routes - only accessible when logged in */}
        <Route 
          path="/" 
          element={user ? <HomePage /> : <Navigate to="/login" />} 
        />
      </Routes>
    </div>
  )
}

export default App