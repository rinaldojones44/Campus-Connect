import axios, { Axios } from 'axios'

const API_URL =  `https://campus-connect-1-89m8.onrender.com/api`

// console.log(API_URL)

const api = axios.create({
    baseURL:API_URL
})

api.interceptors.request.use((config)=>{

      const token = localStorage.getItem('token')

      if(token){

        config.headers.Authorization  = `Bearer ${token}`
      }

      return config
},
 (error)=>{

    console.log("This error comes from api")

    return Promise.reject(error)
 })

 export default api