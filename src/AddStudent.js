import React,{useState} from 'react'
import {useNavigate,useParams} from "react-router-dom";
export default function AddStudent() {
   const navigate = useNavigate()
  const { id } = useParams()

  const students = JSON.parse(
    localStorage.getItem("students") || "[]"
  )

  const editStudent = students.find(
    student => student.id === Number(id)
  )

  const [name, setName] = useState(editStudent?.name || "")
  const [email, setEmail] = useState(editStudent?.email || "")
  const [course, setCourse] = useState(editStudent?.course || "BCA")
  const [phone, setPhone] = useState(editStudent?.phone || "")
  const [address, setAddress] = useState(editStudent?.address || "")

  const handleSubmit = (e) => {
    e.preventDefault()

    const newStudent = {
      id: editStudent ? editStudent.id : Date.now(),
      name,
      email,
      course,
      phone,
      address
    }

    let updatedStudents

    if (editStudent) {
      updatedStudents = students.map(student =>
        student.id === editStudent.id ? newStudent : student
      )
    } else {
      updatedStudents = [...students, newStudent]
    }

    localStorage.setItem("students", JSON.stringify(updatedStudents))

    alert(editStudent ? "Student Updated Successfully!" : "Student Added Successfully!")

    navigate("/")
  }

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "7px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    boxSizing: "border-box"
  }
  return (
     <div style={{
      backgroundColor: "#f1f5f9",
      minHeight: "100vh",
      padding: "30px"
    }}>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "white",
          maxWidth: "500px",
          margin: "auto",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px #ddd"
        }}
      >

        <h1 style={{ textAlign: "center" }}>
          {editStudent ? "Edit Student" : "Add Student"}
        </h1>

        <label>Student Name</label>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          required
        />

        <label>Course</label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={inputStyle}
        >
          <option value="BCA">BCA</option>
          <option value="BIM">BIM</option>
          <option value="BBS">BBS</option>
          <option value="BBA">BBA</option>
        </select>

        <label>Phone</label>
        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={inputStyle}
          required
        />

        <label>Address</label>
        <input
          type="text"
          placeholder="Enter address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={inputStyle}
          required
        />

        <button
          type="submit"
          style={{
            width: "100%",
            backgroundColor: "#2563eb",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          {editStudent ? "Update Student" : "Save Student"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            backgroundColor: "#64748b",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "5px",
            marginTop: "10px",
            cursor: "pointer"
          }}
        >
          Cancel
        </button>

      </form>

    </div>

  )
}
