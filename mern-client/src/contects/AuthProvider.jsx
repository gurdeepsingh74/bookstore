import React, { Children, createContext, useState } from 'react'
import app from '../firebase/firebase.config';
import {createUserWithEmailAndPassword, getAuth} from "firebase/auth";


 export const AuthContext =createContext();
const auth = getAuth(app);


const AuthProvider = ({children}) => {
    const[user,setUser]= useState(null);
    const [loading,setLoading]=useState(true);
    
    const  createUser =(email, password) =>{
      setLoading(true);
      return createUserWithEmailAndPassword(auth, email, password)
    }
 
    // const signUpWithGmail = () => {
    //   return signin
    // }



    const authinfo ={
      createUser
    }
  return (
    
    <AuthContext.Provider value={authinfo}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
