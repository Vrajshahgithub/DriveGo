import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'

export const AuthContext=createContext()

export const AuthProvider=({children})=>{

    const [user,setuser]=useState(null)

    return(
    <>
    <AuthContext.Provider value={{user,setuser}}>
        {children}
    </AuthContext.Provider>
    </>
)
}


export default AuthContext
