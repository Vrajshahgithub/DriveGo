import React, { useEffect, useState } from 'react'
import axios from "axios"
function Users() {

  const [user,setuser]=useState([])

  useEffect(()=>{
    (async()=>{
     try {
       const response=await axios.get("http://localhost:8001/api/v1/users/getuser")
       setuser(response.data.data)
     } catch (error) {
      console.log(error);
     }
    })()
  },[])
  return (
    <>
    

<div className="min-h-screen bg-gray-50 px-5 py-10 sm:px-10">
  <div className="mx-auto max-w-7xl">

    <div className="mb-8">
      <p className="text-sm font-medium uppercase tracking-widest text-gray-500">
        DriveGo / Admin
      </p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">
        Registered Users
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        View all users registered on your platform.
      </p>
    </div>

    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

      <div className="border-b border-gray-200 px-6 py-5">
        <h2 className="text-lg font-semibold text-gray-900">
          All Login Users
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-600">
                User
              </th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-600">
                Username
              </th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-600">
                Email Address
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {user.map((item) => (
              <tr key={item._id} className="transition hover:bg-gray-50">

                <td className="px-6 py-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
                    {item.username?.charAt(0).toUpperCase()}
                  </div>
                </td>

                <td className="px-6 py-5 text-sm font-semibold text-gray-900">
                  {item.username}
                </td>

                <td className="px-6 py-5 text-sm text-gray-600">
                  {item.email}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  </div>
</div>

    </>
  )
}

export default Users
