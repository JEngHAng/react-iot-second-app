import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <div style={{display:"flex", justifyContent:"center", gap:"20px", padding:"20px", backgroundColor:"lightgray"}}>
        <Link to="/">Home</Link>
        <Link to="/saranchai/pageB">PageB</Link>
        <Link to="/pageC">PageC</Link>
    </div>
  )
}
