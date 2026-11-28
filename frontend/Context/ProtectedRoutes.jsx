import React from 'react'
import { useContext } from 'react'
import { Outlet,Navigate } from 'react-router'
import AuthContext from './AuthContext'

function ProtectedRoutes() {

        const { user } = useContext(AuthContext)
    
        if(!user)
        {
            return <Navigate to="/login" replace/>
        }
  return <Outlet/>
}

export default ProtectedRoutes
