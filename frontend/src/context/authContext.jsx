import { createContext,useEffect,useState } from "react";

import axios from 'axios'

export const AuthContext=createContext();


export const AuthContextProvider=({children})=>{

 let [currentUser,setCurrentUser]=useState(
    JSON.parse(localStorage.getItem('user')) || null
 );

 const login=async(inputs)=>{
  let res=await axios.post('http://localhost:4000/api/auth/login',inputs,{
   withCredentials:true,
})
  setCurrentUser(res.data)
 }

 const loginForAdmin=async(inputs)=>{
   let res=await axios.post('http://localhost:4000/api/admin/login',inputs,{
      withCredentials:true,
   })
     setCurrentUser(res.data)
 }


 useEffect(() => {
   if (currentUser) {
     localStorage.setItem("user", JSON.stringify(currentUser));
   } else {
     localStorage.removeItem("user");
   }
 }, [currentUser]); 

 return(
    <AuthContext.Provider value={{currentUser,login,loginForAdmin,setCurrentUser}}>
 {children}
    </AuthContext.Provider>
 )
}