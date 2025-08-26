import React, { createContext, useContext, useState } from "react";
import { User } from '@supabase/supabase-js';



const AuthContext = createContext({
  user: null,
  setAuth: (authUser) => {},
  setUserData: (userData) => {}
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);

  function setAuth(authUser) {
    setUser(authUser);
    //console.log(authUser)
  }

  function setUserData(userData) {
    setUser(userData)
  }

  return (
    <AuthContext.Provider value={{ user, setAuth, setUserData }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const {user, setAuth, setUserData} =  useContext(AuthContext);
  return{user, setAuth, setUserData}
}
