import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import './App.css'
import ProtectedRoute from './Components/protectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'

function App() {


  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App