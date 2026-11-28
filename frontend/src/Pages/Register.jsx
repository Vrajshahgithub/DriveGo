import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import axios from 'axios'


function Register() {

    const [username,setusername]=useState("")
    const [email,setemail]=useState("")
    const [password,setpassword]=useState("")
    const [usernameError,setUerror]=useState(false)
    const [emailError,setEerror]=useState(false)
    const [passwordError,setPerror]=useState(false)
    const navigate=useNavigate()

    const register=async(e)=>{
        e.preventDefault()

        if(!username)   
        {
            setUerror(true)
            return
        }

        if(!email)
        {
            setEerror(true)
            return
        }

        if(!password || password.length<=5)
        {
            setPerror(true)
            return
        }

        setUerror(false)
        setPerror(false)
        setEerror(false)

       try {
        const response=await axios.post("http://localhost:8001/api/v1/users/register",{
            username,
            email,
            password
        })

        console.log(response.data);

        alert("Registration successful!");
        navigate("/home");
       } catch (error) {
          console.log(error.response?.data || error.message);
        alert(error.response?.data?.message || "Registration failed");
       }
    }

      const bck=()=>{
        navigate("/home")
    }



  return (
    <>   
     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-12">

        <button
        onClick={bck}
    type="button"
    className="absolute top-6 left-6 p-2 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 transition"
>
    Back
</button>

            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden grid md:grid-cols-2">

                {/* Left Section */}

                <div className="hidden md:flex flex-col justify-between bg-gray-950 text-white p-12">

                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            DriveGo<span className="text-gray-400">.</span>
                        </h1>

                        <p className="text-gray-400 text-sm mt-2 tracking-widest uppercase">
                            Your Journey Starts Here
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">
                            Welcome to DriveGo
                        </p>

                        <h2 className="text-4xl font-bold leading-tight">
                            Find your ride.
                            <br />
                            Enjoy your journey.
                        </h2>

                        <p className="text-gray-400 mt-5 leading-relaxed">
                            Create your account and discover a simpler
                            way to book your next ride.
                        </p>
                    </div>

                    <p className="text-gray-500 text-sm">
                        © 2026 DriveGo. All rights reserved.
                    </p>

                </div>


                {/* Right Section */}

                <div className="p-7 sm:p-10 md:p-12">

                    <div className="mb-8">

                        <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-3">
                            Get Started
                        </p>

                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                            Create Account
                        </h2>

                        <p className="text-gray-500 text-sm mt-2">
                            Enter your details to create your DriveGo account.
                        </p>

                    </div>


                    <form onSubmit={register} className="space-y-5">

                        {/* Username */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Username
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e)=>setusername(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:bg-white transition duration-200"
                            />

                            {usernameError && (
                                <p className="text-red-500 text-xs mt-2">
                                    Username must be required
                                </p>
                            )}
                        </div>


                        {/* Email */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e)=>setemail(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:bg-white transition duration-200"
                            />

                            {emailError && (
                                <p className="text-red-500 text-xs mt-2">
                                    Email must be required
                                </p>
                            )}
                        </div>


                        {/* Password */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e)=>setpassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:bg-white transition duration-200"
                            />

                            {passwordError && (
                                <p className="text-red-500 text-xs mt-2">
                                    Password must be required
                                </p>
                            )}
                        </div>


                        {/* Register Button */}

                        <button
                            type="submit"
                            className="w-full bg-gray-900 text-white font-semibold py-3.5 rounded-xl hover:bg-gray-800 active:scale-[0.99] transition duration-200 shadow-sm"
                        >
                            Create Account
                        </button>

                    </form>


                    {/* Login Link */}

                    <div className="mt-7 text-center">

                        <p className="text-sm text-gray-500">
                            Already have an account?{" "}

                            <NavLink
                                to="/login"
                                className="font-semibold text-gray-900 hover:text-gray-600 transition"
                            >
                                Login
                            </NavLink>
                        </p>

                    </div>

                </div>

            </div>

        </div>
</>
   
  )
}

export default Register
