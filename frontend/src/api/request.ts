import axios from 'axios'
import type { ApiResult } from '@/types'

const http = axios.create({
  baseURL: '/api',
  timeout: 10000
})

http.interceptors.response.use(
  (response) => {
    const body = response.data as ApiResult<unknown>
    if (body && body.code !== 200) {
      return Promise.reject(new Error(body.message || 'request failed'))
    }
    return response
  },
  (error) => Promise.reject(error)
)

export default http
