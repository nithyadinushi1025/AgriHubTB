
const API_BASE_URL = 'http://localhost:5047/api'

// Get JWT authorization headers
function getAuthHeaders() {
  const token = localStorage.getItem('farmerToken')

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  }
}

// Get all farmers
export async function getFarmers() {
  const response = await fetch(`${API_BASE_URL}/farmers`, {
    headers: getAuthHeaders()
  })

  if (!response.ok) throw new Error('Failed to fetch farmers')
  return response.json()
}

// Get one farmer's profile
export async function getFarmerById(farmerId) {
  const response = await fetch(`${API_BASE_URL}/farmers/${farmerId}`, {
    headers: getAuthHeaders()
  })

  if (!response.ok) throw new Error('Failed to fetch farmer profile')
  return response.json()
}

// Get farmer dashboard statistics
export async function getFarmerDashboard(farmerId) {
  const response = await fetch(
    `${API_BASE_URL}/farmers/${farmerId}/dashboard`,
    {
      headers: getAuthHeaders()
    }
  )

  if (!response.ok) throw new Error('Failed to fetch dashboard')
  return response.json()
}

// Get farmer supply requests
export async function getSupplyRequests(farmerId) {
  const response = await fetch(
    `${API_BASE_URL}/farmers/${farmerId}/supply-requests`,
    {
      headers: getAuthHeaders()
    }
  )

  if (!response.ok) throw new Error('Failed to fetch supply requests')
  return response.json()
}

// Create a new supply request
export async function createSupplyRequest(farmerId, supplyRequest) {
  const response = await fetch(
    `${API_BASE_URL}/farmers/${farmerId}/supply-requests`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(supplyRequest)
    }
  )

  if (!response.ok) {
    const errorMessage = await response.text()
    throw new Error(errorMessage || 'Failed to create supply request')
  }

  return response.json()
}

// Update an existing supply request
export async function updateSupplyRequest(farmerId, requestId, supplyRequest) {
  const response = await fetch(
    `${API_BASE_URL}/farmers/${farmerId}/supply-requests/${requestId}`,
    {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(supplyRequest)
    }
  )

  if (!response.ok) {
    const errorMessage = await response.text()
    throw new Error(errorMessage || 'Failed to update supply request')
  }

  return true
}

// Delete an existing supply request
export async function deleteSupplyRequest(farmerId, requestId) {
  const response = await fetch(
    `${API_BASE_URL}/farmers/${farmerId}/supply-requests/${requestId}`,
    {
      method: 'DELETE',
      headers: getAuthHeaders()
    }
  )

  if (!response.ok) {
    const errorMessage = await response.text()
    throw new Error(errorMessage || 'Failed to delete supply request')
  }

  return true
}

// Update an existing farmer's profile
export async function updateFarmer(farmerId, farmerData) {
  const response = await fetch(
    `${API_BASE_URL}/farmers/${farmerId}`,
    {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(farmerData)
    }
  )

  if (!response.ok) {
    const errorMessage = await response.text()
    throw new Error(errorMessage || 'Failed to update farmer profile')
  }

  return true
}
