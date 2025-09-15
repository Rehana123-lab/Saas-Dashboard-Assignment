import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from './components/ProtectedRoute'
import ContractDetail from './pages/ContractDetail'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

     <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard/>
          </ProtectedRoute>
        }
      />
      <Route
        path="/contracts/:id"
        element={
          <ProtectedRoute>
            <ContractDetail />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<div className="p-8">404 - Not Found</div>} />
    </Routes>

    
    
    </>
  )
}

export default App
