import axios from 'axios'

// Flask Backend URL
const API = axios.create({
  baseURL: 'https://hr-insight-backend-2.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Predict Employee Attrition
export const predictEmployeeRisk = async (employeeData) => {
  try {
    const response = await API.post('/predict', employeeData)
    return response.data
  } catch (error) {
    console.error('Prediction Error:', error)

    throw new Error(
      error.response?.data?.message ||
      'Unable to connect to Flask backend.'
    )
  }
}