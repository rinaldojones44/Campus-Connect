import axios from 'axios'

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '')
const API_URL = rawApiUrl
  ? rawApiUrl.endsWith('/api')
    ? rawApiUrl
    : `${rawApiUrl}/api`
  : '/api'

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