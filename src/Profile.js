import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Profile() {
   const location = useLocation()
   const navigate = useNavigate()
   const [hover, setHover] = useState(false)
   const [showPassword, setShowPassword] = useState(false)

  const user = location.state;

  if (!user) {
    return (
      <div className="container" style={{display:"flex",
        justifyContent:"center",
        flexDirection:"column",
        alignItems:"center",
        border:"1px solid black",
        marginTop:"250px",
        borderRadius:"10px",
        padding:"30px",
        width:"400px",
        marginLeft:"auto",
        marginRight:"auto",
        boxShadow:"0px 0px 10px 0px rgba(0,0,0,0.75)"
      }}>
        <h2>No User Data Found!</h2>
        <button 
        style={{backgroundColor:'red',
        color:"white",
        padding:"10px 20px", 
        border:"none",  
        cursor:"pointer",
        borderRadius:"50px"}} onClick={() => navigate('/')}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    
    <div className="container" style={{display:'flex',
        justifyContent:'center',
        flexDirection:'column',
        alignItems:'center',
        padding:'30px 15px',
        fontFamily:'Arial, sans-serif',
        boxSizing:'border-box',
        border:'1px solid black',
        borderRadius:'10px',
        marginLeft:"auto",
        marginRight:"auto",
        boxShadow:"0px 0px 10px 0px rgba(0,0,0,0.75)",
        width:"400px",
        marginTop:"50px"
    }}>

      <h1>User Profile</h1>

      <h2><b>Name : </b>{user.name}</h2>

      <p><b>Email : </b> {user.email}</p>
      <p>
        <b>Password : </b> 
        {showPassword ? user.password : " ••••••••"}

        <span
          onClick={() => setShowPassword(!showPassword)}
          style={{
            cursor: "pointer",
            marginLeft: "10px",
            fontSize: "18px"
          }}
        >
          {showPassword ? "🙈" : "👁️"}
        </span>
      </p>
      <p><b>Phone : </b> {user.phone}</p>
      <p><b>Address : </b> {user.address}</p>
      <p><b>Date : </b> {user.date}</p>

      <button
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{backgroundColor:hover? 'green':'blue',
        color:"white",
        padding:"10px 20px", 
        border:"none",  
        cursor:"pointer",
        borderRadius:"50px"}}
        onClick={() => navigate('/')}>
        Back
      </button>

    </div>
  )
}
