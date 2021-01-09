import api from './api'

const getHeader = () => {
  const token = localStorage.getItem('access_token')
  return {
    headers: { Authorization: `Bearer ${token}` }
  }
}

const request = async (config) => {
  return api.baseAPI.request({ ...getHeader(), ...config })
}

export default {
  getHeader,
  request
}