import React from 'react'
import { NavLink } from 'react-router'

function AdminDashboard() {
  return (
   <>
 
<div className="min-h-screen bg-[#f5f6f8] p-4 sm:p-7 lg:p-10">

    <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">

            <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                    DriveGo / Administration
                </p>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
                    Dashboard
                </h1>

                <p className="text-sm text-gray-500 mt-2">
                    Welcome to your admin workspace. Manage your platform from here.
                </p>
            </div>

            <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
                <div className="w-9 h-9 rounded-full bg-gray-950 text-white flex items-center justify-center font-bold text-sm">
                    A
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-900">Administrator</p>
                    <p className="text-xs text-gray-500">Admin Account</p>
                </div>
            </div>

        </div>


        {/* Overview Heading */}

        <div className="flex items-center justify-between mb-5">
            <div>
                <h2 className="text-lg font-bold text-gray-900">Platform Overview</h2>
                <p className="text-sm text-gray-500 mt-1">Manage your platform operations</p>
            </div>

            <span className="text-xs font-semibold text-green-700 bg-green-50 border border-green-100 rounded-full px-3 py-1.5">
                ● Admin Panel
            </span>
        </div>


        {/* Management Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">


            {/* Cars */}

            <div className="group bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">

                <div className="flex items-start justify-between mb-8">
                   

                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
                        Inventory
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-950">
                    Cars Management
                </h3>

                <p className="text-sm text-gray-500 mt-2 leading-6 min-h-[48px]">
                    Manage vehicle listings, add new cars and maintain your rental inventory.
                </p>

                <div className="border-t border-gray-100 mt-7 pt-5 space-y-4">

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Add New Car</span>
                        <NavLink
                            to="/admin/cars"
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-950 text-white text-xl hover:bg-gray-700 transition"
                        >
                            +
                        </NavLink>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">View All Cars</span>
                        <NavLink to="/admin/viewcar">
                         <span className="text-lg text-gray-400">→</span>
                         </NavLink>
                    </div>

                </div>

            </div>


            {/* Bookings */}

            <div className="group bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">

                <div className="flex items-start justify-between mb-8">
                  

                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
                        Reservations
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-950">
                    Bookings Management
                </h3>

                <p className="text-sm text-gray-500 mt-2 leading-6 min-h-[48px]">
                    Review customer reservations, track requests and manage booking status.
                </p>

                <div className="border-t border-gray-100 mt-7 pt-5">

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">View All Bookings</span>

                        <NavLink
                            to="/admin/bookings"
                            className="text-sm font-bold text-gray-950 hover:text-gray-500 transition"
                        >
                            View bookings →
                        </NavLink>
                    </div>

                </div>

            </div>


            {/* Users */}

            <div className="group bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300">

                <div className="flex items-start justify-between mb-8">
                    

                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
                        Customers
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-950">
                    Users Management
                </h3>

                <p className="text-sm text-gray-500 mt-2 leading-6 min-h-[48px]">
                    View registered customers and manage their account information.
                </p>

                <div className="border-t border-gray-100 mt-7 pt-5">

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Registered Users</span>

                        <NavLink
                            to="/admin/users"
                            className="text-sm font-bold text-gray-950 hover:text-gray-500 transition"
                        >
                            View users →
                        </NavLink>
                    </div>

                </div>

            </div>

        </div>


        {/* Bottom Information */}

        <div className="mt-10 bg-gray-950 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400 mb-2">
                    DriveGo Administration
                </p>

                <h3 className="text-lg sm:text-xl font-bold text-white">
                    Everything under control.
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                    Manage your rental platform with ease.
                </p>
            </div>

            <div className="text-xs text-gray-500">
                © 2026 DriveGo
            </div>

        </div>

    </div>

</div>

   </>
  )
}

export default AdminDashboard
