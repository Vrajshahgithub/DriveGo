import React, { useState } from 'react'
import { useNavigate } from 'react-router'
function AdminLogin() {

    const [email,setemail]=useState("")
    const [password,setPassword]=useState("")
    const navigate=useNavigate()
    


    const loginadmin=(e)=>{
        e.preventDefault()

        if(!email || !password)
        {
            alert("please enter both fields")
            return
        }

        if(email=="vraj@admin.com" || password=="adminlogin")
        {
            alert(`welcome ${email}`)
            navigate("/admindashboard")
        }
        else
        {
            alert("incorrect credentials")
        }

    }
  return (
    <>
  <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4 py-10 font-sans">

        <div className="w-full max-w-md">

            {/* Brand */}

            <div className="text-center mb-8">

                <h1 className="text-4xl font-extrabold tracking-tight text-white">
                    DriveGo<span className="text-gray-400">.</span>
                </h1>

                <p className="text-gray-400 mt-2 text-sm tracking-wide">
                    Admin Dashboard Access
                </p>

            </div>


            {/* Login Card */}

            <div className="bg-white rounded-2xl p-7 sm:p-10 shadow-2xl border border-gray-200">

                <div className="mb-8">

                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
                        Administrator
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900">
                        Welcome Back
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                        Login to manage your car rental platform.
                    </p>

                </div>


                <form onSubmit={loginadmin} className="space-y-5">

                    {/* Email */}

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-900 focus:bg-white"
                        />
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
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-900 focus:bg-white"
                        />
                    </div>


                    {/* Submit */}

                    <button
                        type="submit"
                        className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-sm active:scale-[0.98]"
                    >
                        Login to Dashboard
                    </button>

                </form>


                <div className="border-t border-gray-100 mt-8 pt-6">

                    <p className="text-center text-xs text-gray-400">
                        Secure Admin Access · DriveGo
                    </p>

                </div>

            </div>


            {/* Footer */}

            <p className="text-center text-xs text-gray-500 mt-6">
                © 2026 DriveGo. All rights reserved.
            </p>

        </div>

    </div>
    </>
  )
}

export default AdminLogin
