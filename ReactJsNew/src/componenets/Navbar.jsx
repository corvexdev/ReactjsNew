import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <>
      <h1>Logo</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/Dashboard/Profile">Profile</Link>
        <Link to="/Dashboard/Settings">Settings</Link>
      </nav>
    </>
  )
}

export default Navbar