import React from 'react'
import Navbar from '../componenets/Navbar'
import Footer from '../componenets/Footer'
import { Outlet } from 'react-router-dom'

function Mainlayout() {
  return (
      <>
    <Navbar />
      <Outlet />
    <Footer/>
     </>
  )
}

export default Mainlayout