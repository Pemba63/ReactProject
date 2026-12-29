import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './Register'
import Profile from './Profile'
import UseEffect from './UseEffect'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/useEffect" element={<UseEffect/>} />
      </Routes>
    </BrowserRouter>
  )
}
