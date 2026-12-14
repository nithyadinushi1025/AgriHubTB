
const API_BASE_URL = 'http://localhost:5047/api'

// FARMER REGISTRATION
export async function registerFarmer(farmerData) {
  const response = await fetch(`${API_BASE_URL}/Auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(farmerData)
  })

  const data = await response.json()

  if (!response.ok) {
    const message = Array.isArray(data.errors)
      ? data.errors.join(', ')
      : data.message || 'Registration failed'

    throw new Error(message)
  }

  return data
}

// FARMER LOGIN
export async function loginFarmer(loginData) {
  const response = await fetch(`${API_BASE_URL}/Auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(loginData)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }

  return data
}
