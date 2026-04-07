import axios from 'axios'
import { useAuthStore } from '../stores/index'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true
  
})

// Attach token
api.interceptors.request.use((config) => {
  const auth = useAuthStore()
  if (auth.accessToken) {
    config.headers.Authorization = 'Bearer ' + auth.accessToken
  }
  return config
})

// Response interceptor for silent refresh (keep your existing code)
let isRefreshing = false
let failedQueue = []

function processQueue(error, token) {
  failedQueue.forEach(p => error ? p.reject(error) : p.resolve(token))
  failedQueue = []
}

api.interceptors.response.use(
  response => response,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry &&
        !original.url.includes('/auth/refresh') &&
        !original.url.includes('/auth/login')) {

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then(token => {
          original.headers.Authorization = 'Bearer ' + token
          return api(original)
        })
      }

      original._retry = true
      isRefreshing = true
      try {
        const auth = useAuthStore()
        const newToken = await auth.refreshAccessToken()
        processQueue(null, newToken)
        original.headers.Authorization = 'Bearer ' + newToken
        return api(original)
      } catch (err) {
        processQueue(err, null)
        useAuthStore().logout()
        window.dispatchEvent(new CustomEvent('nv:session-expired'))
        return Promise.reject(err)
      } finally {

        isRefreshing = false
      }
    }
    return Promise.reject(error)
  }
)

// ── Auth API calls 
export const authService = {
  async register({ firstName, lastName, email, password, role }) {
    const { data } = await api.post('/auth/register', { firstName, lastName, email, password, role })
    return data   // { status, accessToken, user }
  },

  async login({ email, password }) {
    const { data } = await api.post('/auth/login', { email, password })
    return data   // { status, accessToken, user }
  },

  async logout() {
    await api.post('/auth/logout')
  },

  async refresh() {
    const { data } = await api.post('/auth/refresh')
    return data   // { status, accessToken }
  },

  async getMe(token) {
    const { data } = await api.get('/auth/me', {
      headers: token ? { Authorization: 'Bearer ' + token } : {}
    })
    return data.user
  }
}

export default api