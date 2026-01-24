import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import Login from './Components/Auth/Login'
import Register from './Components/Auth/Register'
import Dashboard from './Components/dashboard/dashboard';
import { UserProvider } from './Context/UserContext';

function App() {
 

  return (
      <UserProvider>
    <BrowserRouter>

    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>

      <Route path="/" element={<Navigate to="/login"/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>


    </BrowserRouter>
    </UserProvider>
  )
}

export default App
