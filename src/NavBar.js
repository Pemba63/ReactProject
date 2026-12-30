import React from 'react'
import { Link } from 'react-router-dom'
export default function NavBar() {
  return (
    <nav style={{
      backgroundColor: "#1e293b",
      color: "white",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>

      <h2 style={{ margin: 0 }}>Student Management</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Dashboard
        </Link>

        <Link to="/add" style={{ color: "white", textDecoration: "none" }}>
          Add Student
        </Link>
      </div>

    </nav>
  )
}
