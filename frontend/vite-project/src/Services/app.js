import axios from 'axios'

// const RAW_API_URL = 'https://campus-connect-1-89m8.onrender.com/api' || 'http://localhost:5000/api'
// const API_URL = RAW_API_URL.replace(/\/+$/, '')

const API_URL = `http://localhost:5000/api`

const api = axios.create({
    baseURL: API_URL
})

api.interceptors.request.use((config)=>{

      const token = localStorage.getItem('token')

      if(token){

        config.headers.Authorization  = `Bearer ${token}`
      }

    console.log("Base URL:", config.baseURL)
    console.log("Endpoint:", config.url)
    console.log("Final URL:", api.getUri(config))

      return config
},
 (error)=>{

    console.log("This error comes from api")

    return Promise.reject(error)
 })

 export default api