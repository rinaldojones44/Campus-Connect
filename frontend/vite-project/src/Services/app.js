import axios from 'axios'

const RAW_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const API_URL = RAW_API_URL.replace(/\/+$/, '')

const api = axios.create({
    baseURL: API_URL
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