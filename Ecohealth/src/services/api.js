import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
})

const extractError = (error) => {
  const data = error?.response?.data
  if (!data) return 'Request failed'
  if (typeof data === 'string') return data
  if (data.detail) return data.detail
  if (typeof data === 'object') return JSON.stringify(data)
  return 'Request failed'
}

export const registerUser = async (userData) => {
  try {
    const response = await apiClient.post('/myapp/register/', userData)
    return response.data
  } catch (error) {
    throw new Error(extractError(error) || 'Registration failed')
  }
}

export const loginUser = async (userData) => {
  try {
    const response = await apiClient.post('/myapp/login/', userData)
    return response.data
  } catch (error) {
    throw new Error(extractError(error) || 'Login failed')
  }
}

export const adminLogin = async (userData) => {
  try {
    const response = await apiClient.post('/myapp/admin-login/', userData)
    return response.data
  } catch (error) {
    throw new Error(error?.response?.data?.detail || error?.response?.data || 'Admin login failed')
  }
}

export const fetchSimulationHistory = async () => {
  try {
    const response = await apiClient.get('/simulation-history')
    return response.data
  } catch (error) {
    throw new Error(error?.response?.data?.message || 'Failed to load simulation history')
  }
}

export default apiClient
