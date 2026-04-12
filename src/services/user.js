import api from './api'

// Service object containing all user-related API operations
export const userService = {

  async getProfile() {
    const { data } = await api.get('/users/me')
    return data.user
  },

  async updateProfile({ firstName, lastName, role, institution }) {
    const { data } = await api.patch('/users/me', { firstName, lastName, role, institution })
    return data.user
  },

  async changePassword({ currentPassword, newPassword }) {
    const { data } = await api.patch('/users/me/password', { currentPassword, newPassword })
    return data   // { status, message }
  },

  async getStats() {
    const { data } = await api.get('/users/me/stats')
    return data.stats
  },

  async deleteAccount() {
    await api.delete('/users/me')
  }
}