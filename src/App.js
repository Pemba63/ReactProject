import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './Register'
import Profile from './Profile'
import UseEffect from './UseEffect'
import Dashboard from './Dashboard'
import StudentDetails from './StudentDetails'
import AddStudent from './AddStudent'
import NavBar from './NavBar'

export default function App() {
  return (
    <BrowserRouter>
      <NavBar/>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/useEffect" element={<UseEffect/>} />
        <Route path="/" element={<Dashboard/>} />
        <Route path="/studentDetails" element={<StudentDetails/>} />
        <Route path="/addStudent" element={<AddStudent/>} />
         <Route
          path="/student/:id"
          element={<StudentDetails />}
        />
          <Route
          path="/add"
          element={<AddStudent />}
        />

        <Route
          path="/edit/:id"
          element={<AddStudent />}
        />
        
      </Routes>
    </BrowserRouter>
  )
}
