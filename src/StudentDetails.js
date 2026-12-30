import React from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
export default function StudentDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  // Get student data from navigation state or localStorage
  const students = JSON.parse(
    localStorage.getItem("students") || "[]"
  )

  const student = location.state?.student ||
    students.find(s => String(s.id) === String(id))

  if (!student) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Student Not Found!</h2>
        <button onClick={() => navigate("/")}>
          Back to Dashboard
        </button>
      </div>
    )
  }

  const detailStyle = {
    padding: "15px",
    borderBottom: "1px solid #ddd",
    fontSize: "16px"
  }

  return (
    <div style={{
      backgroundColor: "#f1f5f9",
      minHeight: "100vh",
      padding: "30px"
    }}>

      <div style={{
        backgroundColor: "white",
        maxWidth: "600px",
        margin: "auto",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px #ddd"
      }}>

        <h1 style={{ textAlign: "center" }}>
          Student Details
        </h1>

        <div style={detailStyle}>
          <b>Student ID:</b> {student.id}
        </div>

        <div style={detailStyle}>
          <b>Name:</b> {student.name}
        </div>

        <div style={detailStyle}>
          <b>Email:</b> {student.email}
        </div>

        <div style={detailStyle}>
          <b>Course:</b> {student.course}
        </div>

        <div style={detailStyle}>
          <b>Phone:</b> {student.phone || "Not Provided"}
        </div>

        <div style={detailStyle}>
          <b>Address:</b> {student.address || "Not Provided"}
        </div>

        <button
          onClick={() => navigate("/")}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "5px",
            marginTop: "20px",
            cursor: "pointer"
          }}
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  )
}
