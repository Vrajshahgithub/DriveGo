import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

function MyBookings() {

  const [bookingdata,setbookingdata]=useState([])

  useEffect(()=>{
    (async()=>{
     try {
       const response=await axios.get("http://localhost:8001/api/v1/booking/userbooking",{
        withCredentials:true
       })
       setbookingdata(response.data.data.currentUserbookingdetails)
     } catch (error) {
       console.log(error.response?.data || error.message);
        alert(error.response?.data?.message || "fetched failed");
     }
    })()
  },[])
  return (
   <>
 
<div className="min-h-screen bg-gray-50 px-5 py-10 sm:px-8">
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <div className="mb-10">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gray-500">
        DriveGo
      </p>

      <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        My Bookings
      </h1>

      <p className="mt-3 text-sm text-gray-500 sm:text-base">
        Manage and track all your car bookings in one place.
      </p>
    </div>

    {/* Booking Section */}
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            All Bookings
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your complete booking history will appear here.
          </p>
        </div>

        <span className="w-fit rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600">
          My Bookings
        </span>
      </div>

      {/* Booking Cards */}
      {bookingdata.length > 0 ? (
        <div className="space-y-5">

          {bookingdata.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            >

              {/* Card Header */}
              <div className="flex flex-col gap-3 border-b border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Booking Details
                  </p>

                  <h3 className="mt-1 text-lg font-bold text-gray-900">
                    {item.car?.name}
                  </h3>
                </div>

                <span
                  className={`w-fit rounded-full px-4 py-1.5 text-xs font-semibold ${
                    item.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : item.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {item.status}
                </span>

              </div>

              {/* Card Body */}
              <div className="grid gap-6 p-5 md:grid-cols-2">

                {/* Car Details */}
                <div>

                  <div className="overflow-hidden rounded-xl bg-gray-100">
                    <img
                      src={item.car?.image}
                      alt={item.car?.name}
                      className="h-52 w-full object-cover"
                    />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-gray-900">
                    {item.car?.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Car Rental
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                    <span className="text-sm text-gray-500">
                      Car Price
                    </span>

                    <span className="font-semibold text-gray-900">
                      ₹{item.car?.price}
                    </span>
                  </div>

                </div>

                {/* Booking Information */}
                <div>

                  <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-500">
                    Rental Information
                  </h4>

                  <div className="space-y-5">

                    <div>
                      <p className="text-xs text-gray-500">Pickup Date</p>
                      <p className="mt-1 font-semibold text-gray-900">
                        {item.pickupDate}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Return Date</p>
                      <p className="mt-1 font-semibold text-gray-900">
                        {item.returnDate}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Pickup Location</p>
                      <p className="mt-1 font-semibold text-gray-900">
                        {item.pickupLocation}
                      </p>
                    </div>

                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-xs text-gray-500">Booking ID</p>
                      <p className="mt-1 break-all text-sm font-medium text-gray-700">
                        {item._id}
                      </p>
                    </div>

                  </div>

                  {/* Total Amount */}
                  <div className="mt-6 rounded-xl bg-gray-900 p-5 text-white">

                    <p className="text-sm text-gray-300">
                      Total Booking Amount
                    </p>

                    <h3 className="mt-2 text-2xl font-bold">
                      ₹{item.totalAmount}
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      Booking payment details
                    </p>

                  </div>

                </div>

              </div>
            </div>
          ))}

        </div>
      ) : (

        /* Empty State */
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 px-5 py-16 text-center">

          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <svg
              className="h-8 w-8 text-gray-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z"
              />
            </svg>
          </div>

          <h3 className="text-lg font-semibold text-gray-900">
            No Bookings Yet
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            You haven't booked any cars yet. Your bookings will appear here once you make a reservation.
          </p>

        </div>

      )}

    </div>
  </div>
</div>

   </>
  )
}

export default MyBookings
