import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

function ViewAllCars() {

    const [cars,setcars]=useState([])

    useEffect(()=>{
        (async()=>{
          try {
              const response=await axios.get("http://localhost:8001/api/v1/cars/getcar",{
                withCredentials:true
              })
              setcars(response.data.data)
          } catch (error) {
            console.log(error)
          } 
        })()
    },[])

    const deletecar=async(carId)=>{
        try {
            const res=await axios.delete(`http://localhost:8001/api/v1/cars/deletecar/${carId}`)
            alert("car delete successfully")
        } catch (error) {
              console.log(error.response?.data || error.message);
        alert(error.response?.data?.message || "delete failed");            
        }
    }
  return (
    <>
     <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            DriveGo / Admin Panel
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Posted Cars
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            View and manage all cars listed on DriveGo.
          </p>
        </div>

        {/* Cars Count */}
        <div className="mb-6 flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm">
          <p className="font-semibold text-gray-800">All Listed Vehicles</p>
          <span className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white">
            {cars.length} Cars
          </span>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {cars.map((item)=>(
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Car Image */}
              <div className="h-52 overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>

              {/* Car Details */}
              <div className="p-5">

                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.brand} · {item.category}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700">
                    {item.isAvilable ? "Available" : "Unavailable"}
                  </span>
                </div>

                <div className="mb-4 rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    Rental Price
                  </p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    ₹{item.price}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="mt-1 text-sm font-semibold text-gray-800">{item.area}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Seats</p>
                    <p className="mt-1 text-sm font-semibold text-gray-800">{item.seats}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Transmission</p>
                    <p className="mt-1 text-sm font-semibold text-gray-800">{item.transmission}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Fuel Type</p>
                    <p className="mt-1 text-sm font-semibold text-gray-800">{item.fuleType}</p>
                  </div>
                </div>

                <div className="mt-4 border-t border-gray-100 pt-4">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-500">
                    Description
                  </p>
                  <p className="text-sm leading-6 text-gray-600">
                    {item.details}
                  </p>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-4">
  <button
    onClick={() => deletecar(item._id)}
    className="w-full rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.98]"
  >
    Delete Car
  </button>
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

export default ViewAllCars
