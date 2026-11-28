import React, { useState } from 'react'
import axios from 'axios'
function Cars() {

  const [name,setname]=useState("")
  const[brand,setbrand]=useState("")
  const [category,setcategory]=useState("")
  const [price,setprice]=useState("")
  const [area,setarea]=useState("")
  const [seats,setseats]=useState("")
  const [transmission,settransmission]=useState("")
  const [details,setdetails]=useState("")
  const [image,setimage]=useState(null)
  const [fuleType,setfuelType]=useState("")
  const [isAvilable,setisAvilable]=useState("")

  const adminpost=async(e)=>{
    e.preventDefault()

    if(!name || !brand || !category || !price || !area || !seats || !transmission || !details || !fuleType || !image
     || !isAvilable)
      {
        alert("please required all fields")
        return
      }
    
      
      try {
      const formData = new FormData()

      formData.append("name", name)
      formData.append("brand", brand)
      formData.append("category", category)
      formData.append("price", price)
      formData.append("area", area)
      formData.append("seats", seats)
      formData.append("transmission", transmission)
      formData.append("details", details)
      formData.append("image", image)
      formData.append("fuleType", fuleType)
      formData.append("isAvilable", isAvilable)

        const response=await axios.post("http://localhost:8001/api/v1/cars/postcar",
          formData
          ,{
            withCredentials:true
          }
        )

         alert("details posted successfully")
      } catch (error) {
          console.log(error.response?.data || error.message);
        alert(error.response?.data?.message || "upload failed");
      }

  }


  return (
    <>
  
<div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
  <div className="mx-auto max-w-5xl">

    {/* Page Heading */}
    <div className="mb-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
        DriveGo Admin Panel
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
        Add New Car
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Enter vehicle details and upload a car image to list it on DriveGo.
      </p>
    </div>

    {/* Form Card */}
    <form
      onSubmit={adminpost}
      className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8"
    >

      <div className="mb-7 border-b border-gray-100 pb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Vehicle Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Fill in the details of the vehicle below.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

        {/* Car Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Car Name
          </label>
          <input
            type="text"
            value={name}
            placeholder="Enter car name"
            onChange={(e) => setname(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Brand */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Brand
          </label>
          <input
            type="text"
            value={brand}
            placeholder="Enter car brand"
            onChange={(e) => setbrand(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Category */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Car Category
          </label>
          <select
            value={category}
            onChange={(e) => setcategory(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          >
            <option value="sedan">Sedan</option>
            <option value="suv">SUV</option>
            <option value="hatchback">Hatchback</option>
            <option value="coupe">Coupe</option>
            <option value="truck">Truck</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Price Per Day (₹)
          </label>
          <input
            type="number"
            value={price}
            placeholder="Enter daily price"
            onChange={(e) => setprice(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Area */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Available Area
          </label>
          <select
            value={area}
            onChange={(e) => setarea(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          >
            <option value="ahmedabad">Ahmedabad</option>
            <option value="narol">Narol</option>
            <option value="gatlodia">Ghatlodia</option>
            <option value="ranip">Ranip</option>
            <option value="gota">Gota</option>
          </select>
        </div>

        {/* Seats */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Total Seats
          </label>
          <input
            type="number"
            value={seats}
            placeholder="Enter total seats"
            onChange={(e) => setseats(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Transmission */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Transmission
          </label>
          <input
            type="text"
            value={transmission}
            placeholder="Manual / Automatic"
            onChange={(e) => settransmission(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Fuel Type */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Fuel Type
          </label>
          <input
            type="text"
            value={fuleType}
            placeholder="Petrol / Diesel / CNG / Electric"
            onChange={(e) => setfuelType(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Availability */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Availability
          </label>
          <input
            type="text"
            value={isAvilable}
            placeholder="Available / Not Available"
            onChange={(e) => setisAvilable(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Details */}
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Car Description
          </label>
          <input
            type="text"
            value={details}
            placeholder="Enter car details and description"
            onChange={(e) => setdetails(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Image Upload */}
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Car Image
          </label>

          <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 transition hover:border-gray-500">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setimage(e.target.files[0])}
              className="w-full cursor-pointer text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-black file:px-5 file:py-2.5 file:font-medium file:text-white hover:file:bg-gray-800"
            />
            <p className="mt-3 text-xs text-gray-500">
              Upload a clear image of your car.
            </p>
          </div>
        </div>

      </div>

      {/* Submit Button */}
      <div className="mt-8 border-t border-gray-100 pt-6">
        <button
          type="submit"
          className="w-full rounded-lg bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.99] sm:w-auto"
        >
          Add Car to DriveGo
        </button>
      </div>

    </form>
  </div>
</div>




    </>
  )
}

export default Cars
