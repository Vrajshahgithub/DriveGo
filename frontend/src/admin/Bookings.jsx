import React, { useEffect, useState } from 'react'
import axios from "axios"
function Bookings() {

  const [data,setdata]=useState([])

  useEffect(()=>{
    (async()=>{
     try {
       const response=await axios.get("http://localhost:8001/api/v1/booking/getbooking")
       setdata(response.data.data)
     } catch (error) {
      console.log(error);
     }
    })()
  },[])

  const updatebooking=async(bookingId,status)=>{
    try {
      const res=await axios.patch(`http://localhost:8001/api/v1/booking/updatebookig/${bookingId}`,{
        status
      },{withCredentials:true })

      alert("bookig update")
    } catch (error) {
        console.log(error.response?.data || error.message);
        alert(error.response?.data?.message || "update failed");
    }
  }
  return (
    <>

<div className="min-h-screen bg-gray-100 px-4 py-8 sm:px-6">

  <div className="mx-auto max-w-7xl">

    {/* Page Heading */}
    <div className="mb-7">
      <p className="text-xs font-bold uppercase tracking-[3px] text-gray-500">
        DriveGo Admin
      </p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">
        All Bookings
      </h1>
      <p className="mt-1 text-sm text-gray-500">
        Manage customer reservations and vehicle details
      </p>
    </div>

    {/* Booking List */}
    <div className="space-y-5">

      {data.map((item) => (

        <div
          key={item._id}
          className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >

          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-5 py-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700">
              Booking Overview
            </h2>

            <span className={`rounded-full px-4 py-1.5 text-xs font-bold ${
              item.status === "Confirmed"
                ? "bg-green-100 text-green-700"
                : item.status === "Rejected"
                ? "bg-red-100 text-red-700"
                : "bg-amber-100 text-amber-700"
            }`}>
              {item.status}
            </span>
          </div>

          {/* Three Column Layout */}
          <div className="grid divide-y divide-gray-200 md:grid-cols-3 md:divide-x md:divide-y-0">

            {/* BOOKING DETAILS */}
            <div className="p-5">

              <h3 className="mb-4 text-base font-bold text-gray-900">
                Booking Details
              </h3>

              <div className="space-y-3">

                <div>
                  <p className="text-xs text-gray-500">Customer Name</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {item.fullName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Phone Number</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {item.phoneNumber}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Pickup Date</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {new Date(item.pickupDate).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Return Date</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {new Date(item.returnDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Pickup Location</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {item.pickupLocation}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-900 px-4 py-3">
                  <p className="text-xs text-gray-300">Total Booking Amount</p>
                  <p className="mt-1 text-2xl font-bold text-white">
                    ₹{item.totalAmount}
                  </p>
                </div>

              </div>
            </div>


            {/* CUSTOMER DETAILS */}
            <div className="p-5">

              <h3 className="mb-4 text-base font-bold text-gray-900">
                Customer Details
              </h3>

              <div className="rounded-xl bg-gray-50 p-4">

                <div className="mb-4">
                  <p className="text-xs text-gray-500">Username</p>
                  <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                    {item.user?.username}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Email Address</p>
                  <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                    {item.user?.email}
                  </p>
                </div>

              </div>

              <div className="mt-4 rounded-xl border border-gray-200 p-4">
                <p className="text-xs text-gray-500">Booking Created</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">
                  {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>

            </div>


            {/* CAR DETAILS */}
            <div className="p-5">

              <h3 className="mb-4 text-base font-bold text-gray-900">
                Vehicle Details
              </h3>

              <div className="overflow-hidden rounded-xl border border-gray-200">

                <div className="h-36 bg-gray-100">
                  <img
                    src={item.car?.image}
                    alt={item.car?.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-4">

                  <h4 className="text-lg font-bold text-gray-900">
                    {item.car?.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {item.car?.brand}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-gray-100 pt-4">

                    <div>
                      <p className="text-xs text-gray-500">Category</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {item.car?.category}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Fuel Type</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {item.car?.fuleType}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Transmission</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {item.car?.transmission}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Seats</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {item.car?.seats}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Car Price</p>
                      <p className="text-sm font-semibold text-gray-900">
                        ₹{item.car?.price}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Area</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {item.car?.area}
                      </p>
                    </div>

                  </div>

                  {/* Booking Action Buttons */}
                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => updatebooking(item._id, "Confirmed")}
                      className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                      Confirm
                    </button>

                    <button
                      onClick={() => updatebooking(item._id, "Rejected")}
                      className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </div>

                </div>
              </div>

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>
</div>

    </>
  )
}

export default Bookings
