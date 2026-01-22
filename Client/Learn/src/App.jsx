import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import Login from './Components/Auth/Login'
import Register from './Components/Auth/Register'

function App() {
 

  return (
    <BrowserRouter>

    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>

      <Route path="/" element={<Navigate to="/login"/>}/>
    </Routes>


    </BrowserRouter>
  )
}

export default App
