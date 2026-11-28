import React, { useContext } from 'react'
import { NavLink } from 'react-router'
import AuthContext from '../../Context/AuthContext'
import axios from 'axios'

function Header() {

  const {user}=useContext(AuthContext)
  const {setuser}=useContext(AuthContext)

  const logoutbtn=async(e)=>{
      e.preventDefault()
    
      try {
        const response=await axios.post("http://localhost:8001/api/v1/users/logout",{},{withCredentials:true})
        setuser(null)
      } catch (error) {
        console.log(error)
        console.log(error.response?.data || error.message);
      }
  }



  return (
   <>
   <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <div className="text-2xl font-bold text-gray-900">
          DriveGo
        </div>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
         <NavLink to="/home">Home</NavLink>
         <NavLink to="/booking">Book Now</NavLink>
          <NavLink to="/bookings">My Bookings</NavLink>
         <NavLink to="/about">we Are</NavLink>
         <NavLink to="/contactUs">Contact Us</NavLink>
        </nav>

        {/* Right */}
        

          {user?(
            <button className="rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
            onClick={logoutbtn}
            >Logout</button>
          ):(
            <>
            <div className="flex items-center gap-3">
          <button className="hidden rounded-xl px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 md:block">
            <NavLink to="/register">Register</NavLink>
          </button>

          <button className="rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800">
             <NavLink to="/login">Login</NavLink>
          </button>
          </div>
            </>
          )}

      </div>
    </header>
   </>
  )
}

export default Header
