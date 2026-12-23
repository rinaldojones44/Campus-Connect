
import React, { useEffect, useState } from 'react'
import AuthContext from './AuthContext'
import api from '../Services/app'

const AuthProvider = ({children}) => {

    const [user,setUser]= useState(null)
    const [loading,setLoading]=useState(true)

    useEffect(()=>{
          
        const getUserLoggedIn = async()=>{
         
            const token  = localStorage.getItem('token')

            if(!token){
                return setLoading(false)
            }

            try{

            const response = await api.get('/campus/user',{

               
            })
            setUser(response.data.user)

           
            
             
        }
        catch(error){
            console.log(error)
        }
        finally{
            setLoading(false)
        }
    }

    getUserLoggedIn()
    

    },[])

    const login = (userData)=>{

        setUser(userData)

    }

    // console.log(user)

    const logout = ()=>{

        localStorage.removeItem('token')
        setUser(null)
    }
  return (
     
    <AuthContext.Provider value={{user,login,logout,loading}}>
         
         {children}
         
    </AuthContext.Provider>
  )
}

export default AuthProvider