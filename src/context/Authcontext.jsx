import React, { createContext, useState, useEffect, useContext } from "react";

export const AuthContext = createContext()


export const Authprovider = ({ children  }) => {
  const [user, setuser] = useState(true)
  console.log(user,"user");
  
  return (
    <AuthContext.Provider value={{ user,setuser }}>
      {children }
    </AuthContext.Provider>
  )
}
export const useAuth = () => useContext(AuthContext)