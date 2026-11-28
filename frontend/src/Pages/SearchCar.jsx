import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'

function SearchCar() {

  const [cardata,setcardata]=useState([])
  const [error,seterror]=useState(false)
  const navigate=useNavigate()

  useEffect(()=>{
    (async()=>{
    try {
        const response=await axios.get("http://localhost:8001/api/v1/cars/getcar",{
          withCredentials:true
        })
        seterror(false)
        setcardata(response.data.data)
    } catch (error) {
      console.log(error)
      seterror(true)
    }
    })()
  },[])

  const btnslug=(slug)=>{
    navigate(`/cardetails/${slug}`)
  }
  return (
   <>
  <div className="min-h-screen bg-gray-50 px-5 py-12 sm:px-8 lg:px-16">

    {/* Header */}
    <div className="mb-10 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-600">
        DriveGo Collection
      </p>

      <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Explore Available Cars
      </h1>

      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
        Find the perfect car for your next journey. Choose your ride and enjoy a comfortable drive.
      </p>
    </div>

{error && (
  <div className="mx-auto my-10 max-w-2xl rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm">

    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
      <span className="text-3xl font-bold text-red-500">!</span>
    </div>

    <h2 className="text-2xl font-bold text-gray-900">
      Unable to Load Cars
    </h2>

    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
      Something went wrong while fetching car details.
      Please check your connection or try again later.
    </p>

    <button
      onClick={() => window.location.reload()}
      className="mt-6 rounded-xl bg-[#0A0A0A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#F5D000] hover:text-black"
    >
      Try Again
    </button>

  </div>
)}
   
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

        {cardata.map((item) => (
          <div
            key={item._id}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >

            {/* Car Image */}
            <div className="h-56 overflow-hidden bg-gray-100">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* Car Details */}
            <div className="p-5">

              <div className="mb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-yellow-600">
                  {item.brand}
                </p>

                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  {item.name}
                </h2>
              </div>

              <div className="mb-5 flex items-center justify-between border-t border-gray-100 pt-4">
                <div>
                  <p className="text-xs text-gray-400">Location</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {item.area}
                  </p>
                </div>

                <div className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700">
                  {item.category}
                </div>
              </div>

              {/* Button */}
              <button
              onClick={()=>btnslug(item.slug)}
                className="w-full rounded-xl bg-[#0A0A0A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#F5D000] hover:text-black"
              >
                View More Details
              </button>

            </div>
          </div>
        ))}

      </div>
    
  </div>
  


  </>
  )
}

export default SearchCar
