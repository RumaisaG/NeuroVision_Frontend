import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  // ── State ──────────────────────────────────────────────────────────────────
  // ✅ accessToken lives ONLY in memory — never localStorage, never a cookie.
  //    It expires in 15 min. The httpOnly refreshToken cookie (set by backend)
  //    is used to silently get a new one.
  const accessToken = ref(null)
  const user        = ref(JSON.parse(sessionStorage.getItem('nv_user') || 'null'))
  const loading     = ref(false)
  const error       = ref(null)

  // ── Getters ────────────────────────────────────────────────────────────────
  const isLoggedIn  = computed(() => !!accessToken.value)
  const currentUser = computed(() => user.value)

  // ── Helpers ────────────────────────────────────────────────────────────────
  function setSession(token, u) {
    accessToken.value = token
    user.value        = u
    // sessionStorage: clears when tab closes — safe for non-sensitive display data
    sessionStorage.setItem('nv_user', JSON.stringify(u))
  }

  function clearSession() {
    accessToken.value = null
    user.value        = null
    sessionStorage.removeItem('nv_user')
  }

  // ── Actions ────────────────────────────────────────────────────────────────
  async function register(payload) {
    loading.value = true
    error.value   = null
    try {
      const data = await authService.register(payload)
      // data = { status, accessToken, user }
      setSession(data.accessToken, data.user)
      return data.user
    } catch (err) {
      error.value = err.response?.data?.message || 'Registration failed. Please try again.'
      throw error.value
    } finally {
      loading.value = false
    }
  }

  async function login(payload) {
    loading.value = true
    error.value   = null
    try {
      const data = await authService.login(payload)
      setSession(data.accessToken, data.user)
      return data.user
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed. Please check your credentials.'
      throw error.value
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try { await authService.logout() } catch (_) { /* ignore */ }
    clearSession()
  }

  // Called by the Axios interceptor when a 401 is received — returns new token
  async function refreshAccessToken() {
    // POST /api/auth/refresh — sends the httpOnly cookie automatically
    const data = await authService.refresh()
    accessToken.value = data.accessToken
    return data.accessToken
  }

  // Called on app mount — tries to rehydrate from the refresh cookie
  async function init() {
    if (!user.value) return   // no cached user, nothing to restore
    try {
      const data = await authService.refresh()
      accessToken.value = data.accessToken
      // Refresh user object from server
      const me = await authService.getMe(data.accessToken)
      user.value = me
      sessionStorage.setItem('nv_user', JSON.stringify(me))
    } catch (_) {
      clearSession()   // refresh token expired or invalid
    }
  }

  return {
    accessToken, user, loading, error,
    isLoggedIn, currentUser,
    register, login, logout, refreshAccessToken, init
  }
})