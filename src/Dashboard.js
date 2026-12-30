import React,{useState} from 'react'
import {Link, useNavigate} from "react-router-dom"
export default function Dashboard() {
   const navigate = useNavigate()

  // Default student data
  const defaultStudents = [
    {
      id: 1,
      name: "Pemba Gelje Sherpa",
      email: "pemb@gmail.com",
      course: "BCA",
      phone: "9800000001",
      address: "Kathmandu"
    },
    {
      id: 2,
      name: "Sita Thapa",
      email: "sita@gmail.com",
      course: "BIM",
      phone: "9800000002",
      address: "Pokhara"
    },
    {
      id: 3,
      name: "Hari Gurung",
      email: "hari@gmail.com",
      course: "BCA",
      phone: "9800000003",
      address: "Lalitpur"
    }
  ]

  // Load students from localStorage
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students")

    if (saved) {
      return JSON.parse(saved)
    }

    localStorage.setItem("students", JSON.stringify(defaultStudents))
    return defaultStudents
  })

  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")

  // Delete student
  const deleteStudent = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    )

    if (confirmDelete) {
      const updatedStudents = students.filter(
        student => student.id !== id
      )

      setStudents(updatedStudents)

      localStorage.setItem(
        "students",
        JSON.stringify(updatedStudents)
      )
    }
  }

  // Search and filter
  const filteredStudents = students.filter(student => {

    const matchSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())

    const matchCourse =
      filter === "All" || student.course === filter

    return matchSearch && matchCourse
  })

  // Common card style
  const boxStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px #ddd",
    flex: 1
  }

  // Common button style
  const buttonStyle = {
    color: "white",
    padding: "7px 12px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginRight: "5px"
  }

  return (

    <div style={{
      padding: "30px",
      backgroundColor: "#f1f5f9",
      minHeight: "100vh"
    }}>

      <h1>Student Dashboard</h1>

      <p>Manage your student records</p>

      {/* Summary Cards */}

      <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        marginBottom: "25px"
      }}>

        <div style={boxStyle}>
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div style={boxStyle}>
          <h3>BCA Students</h3>
          <h2>
            {students.filter(s => s.course === "BCA").length}
          </h2>
        </div>

        <div style={boxStyle}>
          <h3>BIM Students</h3>
          <h2>
            {students.filter(s => s.course === "BIM").length}
          </h2>
        </div>

      </div>

      {/* Search, Filter and Add Student */}

      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginBottom: "20px"
      }}>

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            flex: 1,
            minWidth: "180px"
          }}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "5px"
          }}
        >
          <option value="All">All Courses</option>
          <option value="BCA">BCA</option>
          <option value="BIM">BIM</option>
          <option value="BBS">BBS</option>
          <option value="BBA">BBA</option>
        </select>

        <button
          onClick={() => navigate("/add")}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          + Add Student
        </button>

      </div>

      {/* Student Table */}

      <div style={{
        backgroundColor: "white",
        padding: "15px",
        borderRadius: "10px",
        overflowX: "auto"
      }}>

        <h2>Student List</h2>

        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          minWidth: "650px"
        }}>

          <thead>

            <tr style={{
              backgroundColor: "#e2e8f0"
            }}>

              <th style={{ padding: "12px" }}>ID</th>
              <th style={{ padding: "12px" }}>Name</th>
              <th style={{ padding: "12px" }}>Email</th>
              <th style={{ padding: "12px" }}>Course</th>
              <th style={{ padding: "12px" }}>Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredStudents.map(student => (

              <tr
                key={student.id}
                style={{ textAlign: "center" }}
              >

                <td style={{
                  padding: "12px",
                  borderBottom: "1px solid #ddd"
                }}>
                  {student.id}
                </td>

                <td style={{
                  padding: "12px",
                  borderBottom: "1px solid #ddd"
                }}>
                  {student.name}
                </td>

                <td style={{
                  padding: "12px",
                  borderBottom: "1px solid #ddd"
                }}>
                  {student.email}
                </td>

                <td style={{
                  padding: "12px",
                  borderBottom: "1px solid #ddd"
                }}>
                  {student.course}
                </td>

                <td style={{
                  padding: "12px",
                  borderBottom: "1px solid #ddd"
                }}>

                  {/* View Button */}

                  <Link
                    to={`/student/${student.id}`}
                    state={{ student: student }}
                    style={{
                      backgroundColor: "#0ea5e9",
                      color: "white",
                      padding: "7px 12px",
                      borderRadius: "4px",
                      textDecoration: "none",
                      marginRight: "5px",
                      display: "inline-block"
                    }}
                  >
                    View
                  </Link>

                  {/* Edit Button */}

                  <button
                    onClick={() =>
                      navigate(`/edit/${student.id}`)
                    }
                    style={{
                      ...buttonStyle,
                      backgroundColor: "#16a34a"
                    }}
                  >
                    Edit
                  </button>

                  {/* Delete Button */}

                  <button
                    onClick={() => deleteStudent(student.id)}
                    style={{
                      ...buttonStyle,
                      backgroundColor: "#dc2626"
                    }}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

            {filteredStudents.length === 0 && (

              <tr>
                <td
                  colSpan="5"
                  style={{
                    padding: "20px",
                    textAlign: "center"
                  }}
                >
                  No students found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  )
}
