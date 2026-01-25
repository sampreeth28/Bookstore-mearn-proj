import React, { createContext, useState } from 'react'

export const routeGuardContext =createContext

function AuthContext({children}) {

    const[role,setRole]=useState("")
    const[authorised,setAuthorised]=useState(false)

  return (
    <>
        {children}
    </>
  )
}

export default AuthContext