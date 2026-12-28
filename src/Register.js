import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [date, setImmediate] = useState("")
  const [hover, setHover] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name || !email || !password || !phone || !address || !date) {
      alert("Please fill all fields")
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return
    }

    if (!/^\d{10}$/.test(phone)) {
      alert("Phone number must be 10 digits");
      return;
    }


    const user = {
      name,
      email,
      password,
      phone,
      address,
      date
    }

    navigate("/profile", { state: user });
  }

  return (
    <div style={{ display:"flex",
      justifyContent:"center", 
      alignItems:"center", 
      flexDirection:"column",
      marginTop: "50px",
      marginBottom:"50px",
      border: "1px solid black", 
      padding: "20px", 
      width: "400px", 
      marginLeft: "auto", 
      marginRight: "auto",
      boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.75)", 
      borderRadius: "10px"}}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        Name : <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)} 
          style={{marginBottom: "10px",
            border: "1px solid #ccc", borderRadius: "4px", padding: "8px", width: "100%",textAlign: "center"
          }}
        /> 

        <br /><br />

        Email : <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{marginBottom: "10px",
            border: "1px solid #ccc", borderRadius: "4px", padding: "8px", width: "100%",textAlign: "center"
          }}
        />

        <br /><br />

        Password : <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{marginBottom: "10px",
            border: "1px solid #ccc", borderRadius: "4px", padding: "8px", width: "100%",textAlign: "center"
          }}
        />

        <br /><br />

        Phone : <input type="text" 
        placeholder="Enter Phone" 
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{marginBottom: "10px",
            border: "1px solid #ccc", borderRadius: "4px", padding: "8px", width: "100%",textAlign: "center"
          }}
        />

        <br /><br />

        Address : <input type="text"
        placeholder="Enter Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{marginBottom: "10px",
            border: "1px solid #ccc", borderRadius: "4px", padding: "8px", width: "100%",textAlign: "center"
          }}
        />

        <br /><br />

        Date : <input type="date" 
        value={date}
        onChange={(e)=>setImmediate(e.target.value)} 
        style={{marginBottom: "10px",
          border: "1px solid #ccc", borderRadius: "4px", padding: "8px", width: "100%",textAlign: "center"}}
        />

        <br /><br />

        <input type="checkbox" required /> I agree to the terms and conditions

        <br /><br />

        <button type="submit" 
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{backgroundColor:hover? 'green':'blue',
        color:"white",
        padding:"10px 20px", 
        border:"none",  
        cursor:"pointer",
        borderRadius:"50px"}}>Submit</button>
      </form>
    </div>
  )
}
