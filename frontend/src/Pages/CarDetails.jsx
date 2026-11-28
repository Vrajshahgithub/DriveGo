import axios, { Axios } from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
function CarDetails() {

    const [carsdata,setdata]=useState(null)
    const [bookedDates,setbookdates]=useState(null)
    const {slug}=useParams()

    useEffect(()=>{
        (async()=>{
            try {
                const response=await axios.get(`http://localhost:8001/api/v1/cars/getcar/${slug}`,{
                  withCredentials:true
                })
                setdata(response.data.data.car)
            } catch (error) {
               console.log(error.response?.data || error.message);
        alert(error.response?.data?.message );
            }
        })()
    },[slug])


    const [fullName,setfullname]=useState("")
    const [phoneNumber,setphonenumber]=useState("")
    const [pickupDate,setpickupdate]=useState("")
    const [returnDate,setreturndate]=useState("")
    const [pickupLocation,setpickuplocation]=useState("")
    const [totalAmount,settotalAmount]=useState("")


    
    const bookingsubmit=async(e)=>{
      e.preventDefault()

      console.log("Booking function called")

      if(!fullName || !phoneNumber || !pickupDate || !returnDate || !pickupLocation || !totalAmount )
      {
        alert("required all fields")
        return
      }

     const bookingData = {
  carId: carsdata._id,
  fullName,
  phoneNumber,
  pickupDate,
  returnDate,
  pickupLocation,
  totalAmount: Number(totalAmount),
}

      try {
        const response=await axios.post("http://localhost:8001/api/v1/booking/submitbooking",
          bookingData
          ,{
          withCredentials:true
        })

        alert("booking posted successfully")
      } catch (error) {
        console.log(error.response?.data || error.message);
        alert(error.response?.data?.message || "car already booked sorry choose another dates");
      }
    }
  return (
    <>

  <main className="min-h-screen bg-gray-50 text-gray-900">

    {/* Car Details Section */}
    {carsdata && (
      <section className="px-5 py-12 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[3px] text-gray-500 mb-3">
              DRIVEGO / VEHICLE DETAILS
            </p>

            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-950">
              Find Your Perfect <span className="text-gray-400">Ride.</span>
            </h1>

            <p className="mt-3 text-gray-500 text-sm md:text-base">
              Everything you need to know before booking your next journey.
            </p>
          </div>

          {/* Main Car Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

            {/* Car Image */}
            <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="h-[280px] sm:h-[400px] lg:h-[520px]">
                <img
                  src={carsdata.image}
                  alt={carsdata.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest">
                    Vehicle
                  </p>
                  <p className="font-semibold text-gray-900 mt-1">
                    {carsdata.brand}
                  </p>
                </div>

                {/* <span className={`text-xs font-semibold px-4 py-2 rounded-full border ${
                  carsdata.isAvilable
                    ? "bg-green-50 text-green-700 border-green-200"
                    : "bg-red-50 text-red-700 border-red-200"
                }`}>
                  {carsdata.isAvilable ? "Available" : "Not Available"}
                </span> */}
              </div>
            </div>

            {/* Car Information */}
            <div className="flex flex-col">

              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="bg-gray-900 text-white text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full">
                  {carsdata.category}
                </span>

                <span className="text-gray-400 text-sm">
                  {carsdata.area}
                </span>
              </div>

              <p className="text-sm text-gray-400 uppercase tracking-[3px] font-medium">
                {carsdata.brand}
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-950 mt-2">
                {carsdata.name}
              </h2>

              {/* Price */}
              <div className="mt-7 bg-gray-900 text-white rounded-2xl p-6">
                <p className="text-gray-400 text-sm">
                  Rental Price
                </p>

                <div className="flex items-end gap-2 mt-2">
                  <h3 className="text-3xl md:text-4xl font-bold">
                    ₹{carsdata.price}
                  </h3>
                  <span className="text-gray-400 text-sm mb-1">
                    / day
                  </span>
                </div>

                <p className="text-gray-400 text-xs mt-3">
                  Simple pricing for a comfortable journey.
                </p>
              </div>

              {/* Specifications */}
              <div className="mt-9">
                <h3 className="text-xl font-bold text-gray-950 mb-5">
                  Car Specifications
                </h3>

                <div className="grid grid-cols-2 gap-4">

                  <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Location
                    </p>
                    <p className="font-semibold text-gray-900 mt-2">
                      {carsdata.area}
                    </p>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Seating Capacity
                    </p>
                    <p className="font-semibold text-gray-900 mt-2">
                      {carsdata.seats} Seats
                    </p>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Transmission
                    </p>
                    <p className="font-semibold text-gray-900 mt-2">
                      {carsdata.transmission}
                    </p>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Fuel Type
                    </p>
                    <p className="font-semibold text-gray-900 mt-2">
                      {carsdata.fuleType}
                    </p>
                  </div>

                </div>
              </div>

              {/* About Car */}
              <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-950 mb-3">
                  About This Car
                </h3>

                <p className="text-gray-500 text-sm leading-7">
                  {carsdata.details}
                </p>
              </div>

              <div>
  {/* <h2>Already Booked Dates</h2>

  {bookedDates?.map((item) => (
    <div>
      <p>Pickup: {item.pickupDate}</p>
      <p>Return: {item.returnDate}</p>
    </div>
  ))} */}
</div>

            </div>
          </div>
        </div>
      </section>
    )}

    {/* Booking Section */}
    <section className="px-5 py-16 md:px-10 lg:px-16 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Booking Information */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400 mb-4">
            DRIVEGO / RESERVATION
          </p>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-950 leading-tight">
            Ready to Book
            <span className="block text-gray-400">Your Journey?</span>
          </h2>

          <p className="text-gray-500 mt-5 leading-7 max-w-md">
            Complete your booking details and get ready to experience a smooth and comfortable ride with DriveGo.
          </p>

          {carsdata && (
            <div className="mt-9 flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-2xl p-4 max-w-md">
              <img
                src={carsdata.image}
                alt={carsdata.name}
                className="w-20 h-20 object-cover rounded-xl"
              />

              <div className="min-w-0">
                <p className="text-xs text-gray-400 uppercase tracking-wider">
                  Selected Vehicle
                </p>
                <h3 className="font-bold text-gray-900 mt-1 truncate">
                  {carsdata.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  ₹{carsdata.price} / day
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Booking Form */}
        <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-950">
              Booking Details
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Enter your information to submit your booking.
            </p>
          </div>

          <form onSubmit={bookingsubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e)=>setfullname(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="number"
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChange={(e)=>setphonenumber(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Pickup Date
                </label>
                <input
                  type="date"
                  placeholder="Enter pickup date"
                  value={pickupDate}
                  onChange={(e)=>setpickupdate(e.target.value)}
                  className="w-full min-w-0 bg-white border border-gray-200 rounded-xl px-3 py-3.5 text-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Return Date
                </label>
                <input
                  type="date"
                  placeholder="Enter return date"
                  value={returnDate}
                  onChange={(e)=>setreturndate(e.target.value)}
                  className="w-full min-w-0 bg-white border border-gray-200 rounded-xl px-3 py-3.5 text-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
                />
              </div>
            </div>

            {/* Pickup Location */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pickup Location
              </label>
              <input
                type="text"
                placeholder="Enter pickup location"
                value={pickupLocation}
                onChange={(e)=>setpickuplocation(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
              />
            </div>

            {/* Total Amount */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Total Amount (₹)
              </label>
              <input
                type="number"
                placeholder="Enter total amount"
                value={totalAmount}
                onChange={(e)=>settotalAmount(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-4 rounded-xl transition duration-200 shadow-sm"
            >
              Submit Booking
            </button>

            <p className="text-center text-xs text-gray-400 pt-1">
              Thank you for choosing DriveGo.
            </p>

          </form>
        </div>
      </div>
    </section>

  </main>
    </>
  )
}

export default CarDetails
