import { useEffect, useState } from 'react'
import './App.css'

import SupplierDashboard from './SupplierDashboard'
import OfficerDashboard from './OfficerDashboard'
import AdminDashboard from './AdminDashboard'
import Login from './Login'
import Register from './Register'

import {
  getFarmerDashboard,
  getSupplyRequests,
  createSupplyRequest,
  updateSupplyRequest,
  deleteSupplyRequest,
  updateFarmer
} from './services/farmerService'

function App() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(
  Boolean(localStorage.getItem('farmerToken'))
)

  const [activeRole, setActiveRole] = useState(
  localStorage.getItem('userRole') || 'Farmer'
)
  // Farmer portal page navigation
  const [activePage, setActivePage] = useState('dashboard')
  // Farmer quotations
  const [quotations, setQuotations] = useState([
    {
      id: 1,
      supplier: 'Green Harvest Supplies',
      item: 'Organic Fertilizer',
      price: 4500,
      quantity: '50 kg',
      delivery: '2 days',
      status: 'Available'
    },
    {
      id: 2,
      supplier: 'Agro Lanka Traders',
      item: 'Organic Fertilizer',
      price: 4200,
      quantity: '50 kg',
      delivery: '4 days',
      status: 'Available'
    },
    {
      id: 3,
      supplier: 'Nature Grow Solutions',
      item: 'Organic Fertilizer',
      price: 4800,
      quantity: '50 kg',
      delivery: '1 day',
      status: 'Available'
    }
  ])

  // Farmer orders
  const [orders, setOrders] = useState([
    {
      id: 1001,
      supplier: 'Green Harvest Supplies',
      item: 'Rice Seeds',
      quantity: '25 kg',
      total: 7500,
      status: 'Processing',
      delivery: 'Expected in 3 days'
    },
    {
      id: 1002,
      supplier: 'Agro Lanka Traders',
      item: 'Organic Fertilizer',
      quantity: '50 kg',
      total: 4200,
      status: 'Confirmed',
      delivery: 'Expected in 4 days'
    }
  ])

  // Support messages
  const [supportMessages, setSupportMessages] = useState([])
  const [supportForm, setSupportForm] = useState({
    category: 'Order and Delivery',
    subject: '',
    message: ''
  })
  const [supportSuccess, setSupportSuccess] = useState('')
  const [showRegister, setShowRegister] = useState(false)
  const [farmerName, setFarmerName] = useState('')

  const [farmerId, setFarmerId] = useState(
    DEMO_MODE ? 5 : Number(localStorage.getItem('farmerId')) || 0
  )

  // Farmer crop listings
  const [cropListings, setCropListings] = useState([
    {
      id: 1,
      name: 'Rice',
      quantity: 500,
      price: 120,
      location: 'Matara',
      harvestDate: '2026-12-10'
    },
    {
      id: 2,
      name: 'Green Chilli',
      quantity: 150,
      price: 280,
      location: 'Weligama',
      harvestDate: '2026-12-12'
    }
  ])

  // Dashboard data
  const [dashboard, setDashboard] = useState(null)
  const [requests, setRequests] = useState([])

  // General states
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')

  // Request filtering and sorting
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortOption, setSortOption] = useState('newest')

  // Request form states
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [editingRequestId, setEditingRequestId] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [formError, setFormError] = useState('')

  const [formData, setFormData] = useState({
    itemName: '',
    quantity: '',
    unit: 'kg',
    deliveryLocation: '',
    preferredDate: ''
  })

  // Profile form states
  const [showProfileForm, setShowProfileForm] = useState(false)
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileError, setProfileError] = useState('')
  const [profileSuccess, setProfileSuccess] = useState('')

  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    location: ''
  })

  // Additional farmer and farm information
  const [farmDetails, setFarmDetails] = useState({
    farmName: '',
    farmSize: '',
    farmingExperience: '',
    farmingType: 'Conventional',
    mainCrops: '',
    bio: ''
  })

  const [showFarmForm, setShowFarmForm] = useState(false)
  const [profilePhoto, setProfilePhoto] = useState('')

  // Login
function handleLogin(data) {
  setActiveRole(data.role)

  if (data.role === 'Farmer') {
    setFarmerId(Number(data.farmerId))
  } else {
    setFarmerId(0)
  }

  setFarmerName(data.fullName || '')
  setIsAuthenticated(true)
  setLoading(false)
  setError('')
}

  // Logout
  function handleLogout() {
    const confirmed = window.confirm(
      'Are you sure you want to log out of AgriConnect?'
    )

    if (!confirmed) return

    setActiveRole('Farmer')
    setActivePage('dashboard')
    setFarmerName('')
    setShowRegister(false)

    localStorage.removeItem('farmerToken')
    localStorage.removeItem('farmerId')
    localStorage.removeItem('farmerName')

    setFarmerId(0)
    setIsAuthenticated(false)
    setDashboard(null)
    setRequests([])
  }

  // Load dashboard and supply requests
  async function loadDashboard() {
    try {
      setLoading(true)
      setError('')

      if (DEMO_MODE) {
        const sampleDashboard = {
          farmer: {
            id: 5,
            fullName: 'Kasun Perera',
            email: 'kasun@example.com',
            phoneNumber: '0771234567',
            location: 'Matara, Sri Lanka'
          },
          supplyRequestSummary: {
            totalRequests: 4,
            pendingRequests: 2,
            approvedRequests: 1,
            rejectedRequests: 0,
            completedRequests: 1
          }
        }

        const sampleRequests = [
          {
            id: 1,
            itemName: 'Organic Fertilizer',
            quantity: 50,
            unit: 'kg',
            deliveryLocation: 'Matara',
            preferredDate: '2027-01-10',
            createdAt: '2026-12-10',
            status: 'Pending'
          },
          {
            id: 2,
            itemName: 'Rice Seeds',
            quantity: 25,
            unit: 'kg',
            deliveryLocation: 'Weligama',
            preferredDate: '2027-01-15',
            createdAt: '2026-12-11',
            status: 'Approved'
          },
          {
            id: 3,
            itemName: 'Pesticide',
            quantity: 10,
            unit: 'litres',
            deliveryLocation: 'Akuressa',
            preferredDate: '2027-01-18',
            createdAt: '2026-12-12',
            status: 'Pending'
          },
          {
            id: 4,
            itemName: 'Water Pump',
            quantity: 2,
            unit: 'units',
            deliveryLocation: 'Matara',
            preferredDate: '2026-12-20',
            createdAt: '2026-12-08',
            status: 'Completed'
          }
        ]

        setDashboard(sampleDashboard)
        setRequests(sampleRequests)
        return
      }

      const [dashboardData, requestData] = await Promise.all([
        getFarmerDashboard(farmerId),
        getSupplyRequests(farmerId)
      ])

      setDashboard(dashboardData)
      setRequests(Array.isArray(requestData) ? requestData : [])

    } catch (err) {
      setError(err.message || 'Unable to load dashboard.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated && activeRole === 'Farmer' && farmerId) {
      loadDashboard()
    } else {
      setLoading(false)
    }
  }, [isAuthenticated, activeRole, farmerId])
  const farmer = dashboard?.farmer

  // Dynamic request summary
  const summary = {
    totalRequests: requests.length,
    pendingRequests: requests.filter(
      request => request.status === 'Pending'
    ).length,
    approvedRequests: requests.filter(
      request => request.status === 'Approved'
    ).length,
    rejectedRequests: requests.filter(
      request => request.status === 'Rejected'
    ).length,
    completedRequests: requests.filter(
      request => request.status === 'Completed'
    ).length
  }

  // Search and filter requests
  const filteredRequests = requests.filter(request => {
    const search = searchTerm.trim().toLowerCase()

    const matchesSearch =
      !search ||
      String(request.itemName || '').toLowerCase().includes(search) ||
      String(request.deliveryLocation || '').toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'All' ||
      String(request.status || 'Pending').toLowerCase() ===
        statusFilter.toLowerCase()

    return matchesSearch && matchesStatus
  })

  // Sort requests
  const sortedRequests = [...filteredRequests].sort((a, b) => {
    if (sortOption === 'oldest') {
      return new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
    }

    if (sortOption === 'itemName') {
      return String(a.itemName || '').localeCompare(
        String(b.itemName || '')
      )
    }

    if (sortOption === 'deliveryDate') {
      return new Date(a.preferredDate || 0) -
        new Date(b.preferredDate || 0)
    }

    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  })

  // Format dates
  function formatDate(dateValue) {
    if (!dateValue) return 'Not available'

    const date = new Date(dateValue)

    if (Number.isNaN(date.getTime())) return 'Not available'

    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  // Get first letter of name
  function getInitial(name) {
    return name?.trim()?.charAt(0)?.toUpperCase() || 'F'
  }

  // Open new request form
  function openNewRequestForm() {
    setEditingRequestId(null)
    setFormError('')

    setFormData({
      itemName: '',
      quantity: '',
      unit: 'kg',
      deliveryLocation: '',
      preferredDate: ''
    })

    setShowRequestForm(true)
  }

  // Open edit request form
  function openEditForm(request) {
    setEditingRequestId(request.id)
    setFormError('')

    setFormData({
      itemName: request.itemName || '',
      quantity: String(request.quantity ?? ''),
      unit: request.unit || 'kg',
      deliveryLocation: request.deliveryLocation || '',
      preferredDate: request.preferredDate
        ? String(request.preferredDate).slice(0, 10)
        : ''
    })

    setShowRequestForm(true)
  }

  // Request details
  function openRequestDetails(request) {
    setSelectedRequest(request)
  }

  function closeRequestDetails() {
    setSelectedRequest(null)
  }

  // Request progress
  function getRequestProgress(status) {
    const stages = ['Pending', 'Approved', 'Completed']
    const currentStatus = String(status || 'Pending')

    if (currentStatus === 'Rejected') {
      return {
        rejected: true,
        stages,
        currentIndex: -1
      }
    }

    return {
      rejected: false,
      stages,
      currentIndex: stages.indexOf(currentStatus)
    }
  }

  // Close request form
  function closeRequestForm() {
    if (submitting) return

    setShowRequestForm(false)
    setEditingRequestId(null)
    setFormError('')
  }

  // Handle request form input
  function handleInputChange(event) {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  // Refresh dashboard information
  async function refreshDashboard() {
    if (DEMO_MODE) {
      const nextSummary = {
        totalRequests: requests.length,
        pendingRequests: requests.filter(r => r.status === 'Pending').length,
        approvedRequests: requests.filter(r => r.status === 'Approved').length,
        rejectedRequests: requests.filter(r => r.status === 'Rejected').length,
        completedRequests: requests.filter(r => r.status === 'Completed').length
      }

      setDashboard(previous => ({
        ...previous,
        supplyRequestSummary: nextSummary
      }))

      return
    }

    const [dashboardData, requestData] = await Promise.all([
      getFarmerDashboard(farmerId),
      getSupplyRequests(farmerId)
    ])

    setDashboard(dashboardData)
    setRequests(Array.isArray(requestData) ? requestData : [])
  }

  // Create or update supply request
  async function handleSupplyRequestSubmit(event) {
    event.preventDefault()

    try {
      setSubmitting(true)
      setFormError('')

      const requestData = {
        itemName: formData.itemName.trim(),
        quantity: Number(formData.quantity),
        unit: formData.unit,
        deliveryLocation: formData.deliveryLocation.trim(),
        preferredDate: `${formData.preferredDate}T00:00:00`
      }

      if (DEMO_MODE) {
        const isEditing = editingRequestId !== null

        const nextRequests = isEditing
          ? requests.map(request =>
              request.id === editingRequestId
                ? { ...request, ...requestData }
                : request
            )
          : [
              ...requests,
              {
                id: Math.max(0, ...requests.map(r => r.id)) + 1,
                ...requestData,
                createdAt: new Date().toISOString(),
                status: 'Pending'
              }
            ]

        setRequests(nextRequests)

        setDashboard(previous => ({
          ...previous,
          supplyRequestSummary: {
            totalRequests: nextRequests.length,
            pendingRequests: nextRequests.filter(
              r => r.status === 'Pending'
            ).length,
            approvedRequests: nextRequests.filter(
              r => r.status === 'Approved'
            ).length,
            rejectedRequests: nextRequests.filter(
              r => r.status === 'Rejected'
            ).length,
            completedRequests: nextRequests.filter(
              r => r.status === 'Completed'
            ).length
          }
        }))

        setShowRequestForm(false)
        setEditingRequestId(null)

        setFormData({
          itemName: '',
          quantity: '',
          unit: 'kg',
          deliveryLocation: '',
          preferredDate: ''
        })

        setFormSuccess(
          isEditing
            ? 'Supply request updated successfully!'
            : 'Supply request created successfully!'
        )

        return
      }

      if (editingRequestId !== null) {
        await updateSupplyRequest(
          farmerId,
          editingRequestId,
          requestData
        )
      } else {
        await createSupplyRequest(farmerId, requestData)
      }

      await refreshDashboard()

      setShowRequestForm(false)
      setEditingRequestId(null)

      setFormData({
        itemName: '',
        quantity: '',
        unit: 'kg',
        deliveryLocation: '',
        preferredDate: ''
      })

      setFormSuccess(
        editingRequestId !== null
          ? 'Supply request updated successfully!'
          : 'Supply request created successfully!'
      )

    } catch (err) {
      setFormError(err.message || 'Unable to save your request.')
    } finally {
      setSubmitting(false)
    }
  }
    // Open profile editor
  function openProfileForm() {
    if (!farmer) return

    setProfileData({
      fullName: farmer.fullName || '',
      email: farmer.email || '',
      phoneNumber: farmer.phoneNumber || '',
      location: farmer.location || ''
    })

    setProfileError('')
    setProfileSuccess('')
    setShowProfileForm(true)
  }

  // Close profile editor
  function closeProfileForm() {
    if (savingProfile) return

    setShowProfileForm(false)
    setProfileError('')
  }

  // Handle profile input
  function handleProfileInputChange(event) {
    const { name, value } = event.target

    setProfileData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  // Save farmer profile
  async function handleProfileSubmit(event) {
    event.preventDefault()

    try {
      setSavingProfile(true)
      setProfileError('')
      setProfileSuccess('')

      const updatedProfile = {
        fullName: profileData.fullName.trim(),
        email: profileData.email.trim(),
        phoneNumber: profileData.phoneNumber.trim(),
        location: profileData.location.trim()
      }

      if (DEMO_MODE) {
        setDashboard(previous => ({
          ...previous,
          farmer: {
            ...previous.farmer,
            ...updatedProfile
          }
        }))
      } else {
        await updateFarmer(farmerId, updatedProfile)
        await refreshDashboard()
      }

      setShowProfileForm(false)
      setFormSuccess('Farmer profile updated successfully!')

    } catch (err) {
      setProfileError(
        err.message || 'Unable to update farmer profile.'
      )
    } finally {
      setSavingProfile(false)
    }
  }

  function handleFarmInputChange(event) {
    const { name, value } = event.target

    setFarmDetails(previous => ({
      ...previous,
      [name]: value
    }))
  }

  function handleFarmSubmit(event) {
    event.preventDefault()
    setShowFarmForm(false)
    setFormSuccess('Farm information updated successfully!')
  }

  function handleProfilePhotoChange(event) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setFormSuccess('Please select a valid image.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setFormSuccess('Please choose an image smaller than 5 MB.')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setProfilePhoto(reader.result)
    }

    reader.readAsDataURL(file)
  }

  // Delete supply request
  async function handleDeleteRequest(request) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${request.itemName}"? This action cannot be undone.`
    )

    if (!confirmed) return

    try {
      setDeletingId(request.id)
      setFormSuccess('')

      if (DEMO_MODE) {
        const nextRequests = requests.filter(
          item => item.id !== request.id
        )

        setRequests(nextRequests)

        setDashboard(previous => ({
          ...previous,
          supplyRequestSummary: {
            totalRequests: nextRequests.length,
            pendingRequests: nextRequests.filter(
              r => r.status === 'Pending'
            ).length,
            approvedRequests: nextRequests.filter(
              r => r.status === 'Approved'
            ).length,
            rejectedRequests: nextRequests.filter(
              r => r.status === 'Rejected'
            ).length,
            completedRequests: nextRequests.filter(
              r => r.status === 'Completed'
            ).length
          }
        }))
      } else {
        await deleteSupplyRequest(farmerId, request.id)
        await refreshDashboard()
      }

      setFormSuccess('Supply request deleted successfully!')

    } catch (err) {
      window.alert(
        err.message || 'Unable to delete supply request.'
      )
    } finally {
      setDeletingId(null)
    }
  }

  // Add a new crop listing
  function handleAddCrop(event) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    const cropName = String(data.get('cropName') || '').trim()
    const quantity = Number(data.get('quantity'))
    const price = Number(data.get('price'))
    const location = String(data.get('location') || '').trim()
    const harvestDate = String(data.get('harvestDate') || '')

    if (!cropName || !location || quantity <= 0 || price <= 0 || !harvestDate) {
      window.alert('Please enter valid information for all crop fields.')
      return
    }

    const newCrop = {
      id: Date.now(),
      name: cropName,
      quantity,
      price,
      location,
      harvestDate
    }

    setCropListings(previous => [
      newCrop,
      ...previous
    ])

    form.reset()
    setFormSuccess('Crop listing published successfully!')
  }

  // Delete a crop listing
  function handleDeleteCrop(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this crop listing?'
    )

    if (!confirmed) return

    setCropListings(previous =>
      previous.filter(crop => crop.id !== id)
    )

    setFormSuccess('Crop listing deleted successfully!')
  }

  // Login and registration screens
  if (!isAuthenticated) {
    return showRegister ? (
      <Register
        onBackToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login
        onLogin={handleLogin}
        onShowRegister={() => setShowRegister(true)}
      />
    )
  }

  // Temporary role dashboard access
  if (activeRole === 'Supplier') {
    return <SupplierDashboard onLogout={handleLogout} />
  }

  if (activeRole === 'Officer') {
    return <OfficerDashboard onLogout={handleLogout} />
  }

  if (activeRole === 'Admin') {
    return <AdminDashboard onLogout={handleLogout} />
  }

  // Loading screen
  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <h3>Loading AgriConnect...</h3>
        <p>Preparing your farmer dashboard.</p>
      </div>
    )
  }

  // Error screen
  if (error) {
    return (
      <div className="loading-screen">
        <h2>Unable to load dashboard</h2>
        <p>{error}</p>

        <button
          className="primary-button"
          onClick={loadDashboard}
        >
          Try Again
        </button>
      </div>
    )
  }

  // Missing farmer information
  if (!farmer || !summary) {
    return (
      <div className="loading-screen">
        <h2>Farmer information is unavailable.</h2>

        <button
          className="primary-button"
          onClick={loadDashboard}
        >
          Reload Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">ðŸŒ¿</div>

          <div>
            <h2>AgriConnect</h2>
            <span>FARMER PORTAL</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MAIN MENU</p>

          <button
            className={`sidebar-link ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('dashboard')}
          >
            <span>â–¦</span>
            Dashboard
          </button>

          <button
            className={`sidebar-link ${activePage === 'requests' ? 'active' : ''}`}
            onClick={() => setActivePage('requests')}
          >
            <span>â˜·</span>
            My Requests
          </button>

          <button
            className={`sidebar-link ${activePage === 'profile' ? 'active' : ''}`}
            onClick={() => setActivePage('profile')}
          >
            <span>ðŸ‘¤</span>
            My Profile
          </button>

          <button
            className={`sidebar-link ${activePage === 'crops' ? 'active' : ''}`}
            onClick={() => setActivePage('crops')}
          >
            <span>ðŸŒ¾</span>
            My Crop Listings
          </button>

          <button
            className={`sidebar-link ${activePage === 'quotations' ? 'active' : ''}`}
            onClick={() => setActivePage('quotations')}
          >
            <span>ðŸ’°</span>
            Compare Quotations
          </button>

          <button
            className={`sidebar-link ${activePage === 'orders' ? 'active' : ''}`}
            onClick={() => setActivePage('orders')}
          >
            <span>ðŸ“¦</span>
            My Orders
          </button>

          <button
            className={`sidebar-link ${activePage === 'support' ? 'active' : ''}`}
            onClick={() => setActivePage('support')}
          >
            <span>ðŸŽ§</span>
            Contact Support
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">ðŸ’¡</div>
            <h4>Need assistance?</h4>
            <p>
              Our agriculture support team is here to help.
            </p>

            <a href="mailto:support@agriconnect.lk">
              Contact Support â†’
            </a>
          </div>

          <button
            className="sidebar-logout-button"
            onClick={handleLogout}
            type="button"
          >
            <span>â†ª</span>
            Logout
          </button>

          <div className="sidebar-footer">
            <span>ðŸŒ±</span>

            <p>
              Growing together,
              <br />
              for a better tomorrow.
            </p>
          </div>
        </div>


      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content" id="dashboard">

        {/* HEADER */}
        <header className="top-header">

          <div>
            <span className="welcome-tag">
              FARMER PORTAL
            </span>

            <h1>
              {activePage === 'dashboard' && `Welcome back, ${farmer.fullName}! ðŸ‘‹`}
              {activePage === 'requests' && 'My Supply Requests'}
              {activePage === 'profile' && 'My Profile'}
              {activePage === 'crops' && 'My Crop Listings'}
              {activePage === 'quotations' && 'Compare Quotations'}
              {activePage === 'orders' && 'My Orders'}
              {activePage === 'support' && 'Contact Support'}
            </h1>

            <p>
              Here's what's happening with your farming activities.
            </p>
          </div>

          <div className="header-profile">
            <div className="notification-icon">ðŸ””</div>

            <div className="avatar">
              {getInitial(farmer.fullName)}
            </div>

            <div className="header-user">
              <strong>{farmer.fullName}</strong>
              <span>Farmer Account</span>
            </div>
          </div>

        </header>

        {/* SUCCESS MESSAGE */}
        {formSuccess && (
          <div className="success-message">
            <span>âœ“ {formSuccess}</span>

            <button onClick={() => setFormSuccess('')}>
              Ã—
            </button>
          </div>
        )}


        {/* STATISTICS */}
        {activePage === 'dashboard' && (
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon green">ðŸ“‹</div>

            <div className="stat-info">
              <p>Total Requests</p>
              <h2>{summary.totalRequests ?? 0}</h2>
            </div>

            <span className="stat-decoration">â†—</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">âŒ›</div>

            <div className="stat-info">
              <p>Pending Requests</p>
              <h2>{summary.pendingRequests ?? 0}</h2>
            </div>

            <span className="stat-decoration">â†—</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">âœ“</div>

            <div className="stat-info">
              <p>Approved Requests</p>
              <h2>{summary.approvedRequests ?? 0}</h2>
            </div>

            <span className="stat-decoration">â†—</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">ðŸŒ±</div>

            <div className="stat-info">
              <p>Completed Requests</p>
              <h2>{summary.completedRequests ?? 0}</h2>
            </div>

            <span className="stat-decoration">â†—</span>
          </div>

        </section>
        )}

        {/* FARMER DASHBOARD EXTRA SECTION */}
        {activePage === 'dashboard' && (
          <section className="farmer-dashboard-extra">

            {/* WELCOME BANNER */}
            <div className="dashboard-welcome">
              <div>
                <span className="welcome-label">FARMER PORTAL</span>
                <h2>Welcome back, {farmerName || 'Farmer'}! ðŸŒ±</h2>
                <p>
                  Manage your farming activities, explore supplier offers,
                  and keep track of your orders.
                </p>
              </div>

              <div className="welcome-icon">ðŸŒ¾</div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="dashboard-quick-actions">
              <button onClick={openNewRequestForm}>
                <span>ï¼‹</span>
                New Supply Request
              </button>

              <button onClick={() => setActivePage('crops')}>
                <span>ðŸŒ±</span>
                Manage Crops
              </button>

              <button onClick={() => setActivePage('quotations')}>
                <span>ðŸ“Š</span>
                Compare Quotations
              </button>
            </div>

            {/* LOWER DASHBOARD */}
            <div className="dashboard-lower-grid">

              {/* RECENT REQUESTS */}
              <div className="content-card">
                <div className="dashboard-card-heading">
                  <div>
                    <h3>Recent Supply Requests</h3>
                    <p>Your latest farming supply requests</p>
                  </div>
                  <span>ðŸ“‹</span>
                </div>

                {requests.length > 0 ? (
                  requests.slice(0, 3).map((request, index) => (
                    <div className="dashboard-list-item" key={request.id || index}>
                      <div>
                        <strong>
                          {request.title || request.productName || request.name || 'Supply Request'}
                        </strong>
                        <small>
                          {request.status || 'Pending'}
                        </small>
                      </div>
                      <span className="dashboard-item-icon">â†—</span>
                    </div>
                  ))
                ) : (
                  <p className="dashboard-empty">
                    No supply requests yet.
                  </p>
                )}

                <button
                  className="dashboard-view-button"
                  onClick={() => setActivePage('requests')}
                >
                  View All Requests â†’
                </button>
              </div>

              {/* ORDERS */}
              <div className="content-card">
                <div className="dashboard-card-heading">
                  <div>
                    <h3>My Recent Orders</h3>
                    <p>Track your confirmed orders</p>
                  </div>
                  <span>ðŸšš</span>
                </div>

                {orders.length > 0 ? (
                  orders.slice(0, 3).map((order, index) => (
                    <div className="dashboard-list-item" key={order.id || index}>
                      <div>
                        <strong>
                          {order.productName || order.title || `Order #${order.id || index + 1}`}
                        </strong>
                        <small>
                          {order.status || 'Processing'}
                        </small>
                      </div>
                      <span className="dashboard-item-icon">â†—</span>
                    </div>
                  ))
                ) : (
                  <p className="dashboard-empty">
                    No orders available yet.
                  </p>
                )}

                <button
                  className="dashboard-view-button"
                  onClick={() => setActivePage('orders')}
                >
                  Track My Orders â†’
                </button>
              </div>

              {/* FARM OVERVIEW */}
              <div className="content-card farm-overview-card">
                <div className="dashboard-card-heading">
                  <div>
                    <h3>Farm at a Glance</h3>
                    <p>Your farming activity overview</p>
                  </div>
                  <span>ðŸŒ¿</span>
                </div>

                <div className="farm-overview-stat">
                  <span>Crop Listings</span>
                  <strong>{cropListings.length}</strong>
                </div>

                <div className="farm-overview-stat">
                  <span>Available Quotations</span>
                  <strong>{quotations.length}</strong>
                </div>

                <div className="farm-overview-stat">
                  <span>My Orders</span>
                  <strong>{orders.length}</strong>
                </div>

                <div className="farming-tip">
                  <strong>ðŸ’¡ Farming Tip</strong>
                  <p>
                    Keep your crop information updated to help suppliers
                    understand your farming needs.
                  </p>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* REQUESTS AND SUMMARY */}
        {activePage === 'requests' && (
        <section className="dashboard-grid">

          <div
            className="content-card requests-card"
            id="requests"
          >

            <div className="card-heading">

              <div>
                <span className="section-tag">ACTIVITY</span>
                <h2>My Supply Requests</h2>
                <p>
                  Track and manage your supply requirements.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={openNewRequestForm}
              >
                + New Supply Request
              </button>

            </div>

            {/* REQUEST FILTERS */}
            <div
              className="request-filters"
              style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
                margin: '20px 0',
                alignItems: 'center'
              }}
            >

              <input
                type="search"
                value={searchTerm}
                onChange={event =>
                  setSearchTerm(event.target.value)
                }
                placeholder="Search item or delivery location..."
                aria-label="Search supply requests"
                style={{
                  flex: '1 1 240px',
                  minWidth: '180px',
                  padding: '11px 14px',
                  border: '1px solid #dce5dc',
                  borderRadius: '8px',
                  outlineColor: '#39834b'
                }}
              />

              <select
                value={sortOption}
                onChange={event =>
                  setSortOption(event.target.value)
                }
                aria-label="Sort supply requests"
                style={{
                  flex: '0 1 190px',
                  minWidth: '160px',
                  padding: '11px 14px',
                  border: '1px solid #dce5dc',
                  borderRadius: '8px',
                  background: '#fff',
                  color: '#24352b'
                }}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="itemName">Item name (Aâ€“Z)</option>
                <option value="deliveryDate">
                  Delivery date (earliest)
                </option>
              </select>

              <select
                value={statusFilter}
                onChange={event =>
                  setStatusFilter(event.target.value)
                }
                aria-label="Filter requests by status"
                style={{
                  flex: '0 1 180px',
                  minWidth: '150px',
                  padding: '11px 14px',
                  border: '1px solid #dce5dc',
                  borderRadius: '8px',
                  background: '#fff',
                  color: '#24352b'
                }}
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Completed">Completed</option>
              </select>

            </div>

            {/* REQUEST TABLE */}
            <div className="table-container">

              <table className="requests-table">

                <thead>
                  <tr>
                    <th>ITEM NAME</th>
                    <th>QUANTITY</th>
                    <th>DELIVERY LOCATION</th>
                    <th>DATE CREATED</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredRequests.length > 0 ? (
                    sortedRequests.map(request => (
                      <tr key={request.id}>

                        <td>
                          <strong>{request.itemName}</strong>
                        </td>

                        <td>
                          {request.quantity} {request.unit}
                        </td>

                        <td>{request.deliveryLocation}</td>

                        <td>
                          {formatDate(request.createdAt)}
                        </td>

                        <td>
                          <span
                            className={`status-badge ${
                              String(
                                request.status || 'Pending'
                              ).toLowerCase()
                            }`}
                          >
                            {request.status}
                          </span>
                        </td>

                        <td>
                          <div className="action-buttons">

                            <button
                              className="view-button"
                              onClick={() =>
                                openRequestDetails(request)
                              }
                              title="View request details"
                            >
                              ðŸ‘ View
                            </button>

                            <button
                              className="edit-button"
                              onClick={() =>
                                openEditForm(request)
                              }
                              disabled={deletingId === request.id}
                              title="Edit request"
                            >
                              âœï¸ Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() =>
                                handleDeleteRequest(request)
                              }
                              disabled={deletingId === request.id}
                              title="Delete request"
                            >
                              {deletingId === request.id
                                ? 'Deleting...'
                                : 'ðŸ—‘ Delete'}
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="empty-message"
                      >
                        {requests.length === 0
                          ? 'No supply requests found. Create your first request!'
                          : 'No requests match your search or selected status.'}
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

            <div className="table-footer">
              Showing {filteredRequests.length} of {requests.length} supply request(s)
            </div>

          </div>

          {/* REQUEST SUMMARY */}
          <div className="content-card">

            <div className="card-heading">
              <div>
                <span className="section-tag">OVERVIEW</span>
                <h2>Request Summary</h2>
                <p>Your request status overview.</p>
              </div>
            </div>

            <div className="summary-chart">

              <div className="chart-circle">
                <div className="chart-center">
                  <h2>{summary.totalRequests ?? 0}</h2>
                  <span>Total</span>
                </div>
              </div>

              <div className="chart-legend">

                <div className="legend-item">
                  <span
                    className="legend-dot"
                    style={{ background: '#e7a33e' }}
                  ></span>
                  Pending
                  <strong>
                    {summary.pendingRequests ?? 0}
                  </strong>
                </div>

                <div className="legend-item">
                  <span
                    className="legend-dot"
                    style={{ background: '#39834b' }}
                  ></span>
                  Approved
                  <strong>
                    {summary.approvedRequests ?? 0}
                  </strong>
                </div>

                <div className="legend-item">
                  <span
                    className="legend-dot"
                    style={{ background: '#d45b55' }}
                  ></span>
                  Rejected
                  <strong>
                    {summary.rejectedRequests ?? 0}
                  </strong>
                </div>

                <div className="legend-item">
                  <span
                    className="legend-dot"
                    style={{ background: '#6486c7' }}
                  ></span>
                  Completed
                  <strong>
                    {summary.completedRequests ?? 0}
                  </strong>
                </div>

              </div>

            </div>

          </div>

        </section>
        )}

        {/* PROFILE AND FARMING INSIGHT */}
        {activePage === 'profile' && (
          <div className="farmer-profile-page">

            {/* PROFILE HERO */}
            <section className="profile-hero-card">
              <div className="profile-hero-left">
                <div className="profile-photo-wrapper">
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Farmer profile"
                      className="profile-photo-image"
                    />
                  ) : (
                    <div className="profile-avatar-large">
                      {getInitial(farmer.fullName)}
                    </div>
                  )}

                  <label className="profile-photo-upload" title="Change profile photo">
                    ðŸ“·
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProfilePhotoChange}
                      hidden
                    />
                  </label>
                </div>

                <div className="profile-hero-info">
                  <span className="section-tag">FARMER ACCOUNT</span>
                  <h2>{farmer.fullName || 'Farmer'}</h2>
                  <p>ðŸŒ± AgriConnect Farmer Community</p>
                  <span className="profile-status">
                    <span className="status-dot"></span>
                    Active Account
                  </span>
                </div>
              </div>

              <button
                className="primary-button"
                type="button"
                onClick={openProfileForm}
              >
                âœï¸ Edit Personal Information
              </button>
            </section>

            {/* PROFILE COMPLETION */}
            <section className="profile-completion-card">
              <div className="profile-completion-heading">
                <div>
                  <span className="section-tag">YOUR ACCOUNT</span>
                  <h3>Profile Overview</h3>
                  <p>Keep your information updated to get the most out of AgriConnect.</p>
                </div>

                <strong>
                  {Math.round(
                    [
                      farmer.fullName,
                      farmer.email,
                      farmer.phoneNumber,
                      farmer.location
                    ].filter(value => value && value.trim()).length / 4 * 100
                  )}%
                </strong>
              </div>

              <div className="profile-progress-track">
                <div
                  className="profile-progress-fill"
                  style={{
                    width: `${
                      Math.round(
                        [
                          farmer.fullName,
                          farmer.email,
                          farmer.phoneNumber,
                          farmer.location
                        ].filter(value => value && value.trim()).length / 4 * 100
                      )
                    }%`
                  }}
                ></div>
              </div>

              <p className="profile-completion-note">
                Complete your personal information to improve your profile.
              </p>
            </section>

            {/* PERSONAL INFORMATION */}
            <section className="profile-section-card">
              <div className="profile-section-heading">
                <div>
                  <span className="section-tag">PERSONAL DETAILS</span>
                  <h3>Personal Information</h3>
                  <p>Your registered contact and identification details.</p>
                </div>
                <span className="profile-section-icon">ðŸ‘¤</span>
              </div>

              <div className="profile-information-grid">
                <div className="profile-information-item">
                  <span>Full Name</span>
                  <strong>{farmer.fullName || 'Not provided'}</strong>
                </div>

                <div className="profile-information-item">
                  <span>Email Address</span>
                  <strong>{farmer.email || 'Not provided'}</strong>
                </div>

                <div className="profile-information-item">
                  <span>Phone Number</span>
                  <strong>{farmer.phoneNumber || 'Not provided'}</strong>
                </div>

                <div className="profile-information-item">
                  <span>Location</span>
                  <strong>{farmer.location || 'Not provided'}</strong>
                </div>
              </div>
            </section>

            {/* FARM INFORMATION */}
            <section className="profile-section-card">
              <div className="profile-section-heading">
                <div>
                  <span className="section-tag">AGRICULTURAL DETAILS</span>
                  <h3>My Farm Information</h3>
                  <p>Manage your farm details and farming activities.</p>
                </div>

                <button
                  className="primary-button"
                  type="button"
                  onClick={() => setShowFarmForm(!showFarmForm)}
                >
                  {showFarmForm ? 'Cancel' : 'âœï¸ Edit Farm Details'}
                </button>
              </div>

              {showFarmForm && (
                <form className="farm-edit-form" onSubmit={handleFarmSubmit}>
                  <div className="farm-form-grid">
                    <label>
                      Farm Name
                      <input
                        name="farmName"
                        value={farmDetails.farmName}
                        onChange={handleFarmInputChange}
                        placeholder="Enter your farm name"
                      />
                    </label>

                    <label>
                      Farm Size
                      <input
                        name="farmSize"
                        value={farmDetails.farmSize}
                        onChange={handleFarmInputChange}
                        placeholder="e.g. 2 acres"
                      />
                    </label>

                    <label>
                      Farming Experience
                      <input
                        name="farmingExperience"
                        value={farmDetails.farmingExperience}
                        onChange={handleFarmInputChange}
                        placeholder="e.g. 5 years"
                      />
                    </label>

                    <label>
                      Farming Type
                      <select
                        name="farmingType"
                        value={farmDetails.farmingType}
                        onChange={handleFarmInputChange}
                      >
                        <option value="Conventional">Conventional</option>
                        <option value="Organic">Organic</option>
                        <option value="Mixed Farming">Mixed Farming</option>
                        <option value="Livestock Farming">Livestock Farming</option>
                        <option value="Other">Other</option>
                      </select>
                    </label>

                    <label className="farm-full-width">
                      Main Crops
                      <input
                        name="mainCrops"
                        value={farmDetails.mainCrops}
                        onChange={handleFarmInputChange}
                        placeholder="e.g. Rice, Coconut, Vegetables"
                      />
                    </label>

                    <label className="farm-full-width">
                      About Your Farm
                      <textarea
                        name="bio"
                        value={farmDetails.bio}
                        onChange={handleFarmInputChange}
                        placeholder="Tell us about your farm and agricultural activities..."
                        rows="4"
                      />
                    </label>
                  </div>

                  <button className="primary-button" type="submit">
                    ðŸ’¾ Save Farm Information
                  </button>
                </form>
              )}

              <div className="profile-information-grid">
                <div className="profile-information-item">
                  <span>Farm Name</span>
                  <strong>{farmDetails.farmName || 'Not added yet'}</strong>
                </div>

                <div className="profile-information-item">
                  <span>Farm Size</span>
                  <strong>{farmDetails.farmSize || 'Not added yet'}</strong>
                </div>

                <div className="profile-information-item">
                  <span>Farming Experience</span>
                  <strong>{farmDetails.farmingExperience || 'Not added yet'}</strong>
                </div>

                <div className="profile-information-item">
                  <span>Farming Type</span>
                  <strong>{farmDetails.farmingType || 'Not added yet'}</strong>
                </div>

                <div className="profile-information-item">
                  <span>Main Crops</span>
                  <strong>{farmDetails.mainCrops || 'Not added yet'}</strong>
                </div>

                <div className="profile-information-item">
                  <span>About My Farm</span>
                  <strong>{farmDetails.bio || 'No description added yet.'}</strong>
                </div>
              </div>
            </section>

            {/* FARMING INSIGHT */}
            <section className="profile-farming-insight">
              <div className="profile-insight-icon">ðŸŒ¿</div>

              <div>
                <span className="section-tag">FARMING INSIGHT</span>
                <h3>Grow smarter, farm better.</h3>
                <p>
                  Healthy soil is the foundation of productive farming.
                  Use suitable organic matter, maintain proper soil moisture,
                  and monitor your crops regularly for healthier harvests.
                </p>
                <span className="tip-footer">
                  AGRICULTURE KNOWLEDGE CENTER
                </span>
              </div>
            </section>

            {/* ACCOUNT SETTINGS */}
            <section className="profile-account-card">
              <div>
                <span className="section-tag">ACCOUNT SETTINGS</span>
                <h3>Manage Your Account</h3>
                <p>Keep your contact information accurate and up to date.</p>
              </div>

              <button
                className="primary-button"
                type="button"
                onClick={openProfileForm}
              >
                Update Account Details
              </button>
            </section>

          </div>
        )}

        {/* COMPARE QUOTATIONS PAGE */}
        {activePage === 'quotations' && (
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-tag">SUPPLIER OFFERS</span>
                <h2>Compare Quotations ðŸ’°</h2>
                <p>Compare supplier prices and delivery options.</p>
              </div>
            </div>

            {quotations.length === 0 ? (
              <p>No quotations available yet.</p>
            ) : (
              <div className="table-container">
                <table className="requests-table">
                  <thead>
                    <tr>
                      <th>SUPPLIER</th>
                      <th>ITEM</th>
                      <th>PRICE (LKR)</th>
                      <th>QUANTITY</th>
                      <th>DELIVERY</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotations.map(quotation => (
                      <tr key={quotation.id}>
                        <td><strong>{quotation.supplier}</strong></td>
                        <td>{quotation.item}</td>
                        <td>Rs. {quotation.price.toLocaleString('en-LK')}</td>
                        <td>{quotation.quantity}</td>
                        <td>{quotation.delivery}</td>
                        <td>
                          <button
                            className="primary-button"
                            onClick={() => {
                              const confirmed = window.confirm(
                                `Select ${quotation.supplier}'s quotation for Rs. ${quotation.price}?`
                              )
                              if (confirmed) {
                                setOrders(previous => [
                                  ...previous,
                                  {
                                    id: Date.now(),
                                    supplier: quotation.supplier,
                                    item: quotation.item,
                                    quantity: quotation.quantity,
                                    total: quotation.price,
                                    status: 'Confirmed',
                                    delivery: `Expected in ${quotation.delivery}`
                                  }
                                ])
                                setQuotations(previous =>
                                  previous.filter(item => item.id !== quotation.id)
                                )
                                setFormSuccess('Quotation selected and demo order created!')
                                setActivePage('orders')
                              }
                            }}
                          >
                            Select
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* MY ORDERS PAGE */}
        {activePage === 'orders' && (
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-tag">PURCHASE TRACKING</span>
                <h2>My Orders ðŸ“¦</h2>
                <p>View your confirmed orders and delivery progress.</p>
              </div>
            </div>

            {orders.length === 0 ? (
              <p>You haven't placed any orders yet.</p>
            ) : (
              <div className="table-container">
                <table className="requests-table">
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>SUPPLIER</th>
                      <th>ITEM</th>
                      <th>QUANTITY</th>
                      <th>TOTAL</th>
                      <th>STATUS</th>
                      <th>DELIVERY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td>{order.supplier}</td>
                        <td>{order.item}</td>
                        <td>{order.quantity}</td>
                        <td>Rs. {order.total.toLocaleString('en-LK')}</td>
                        <td>
                          <span className="status-badge pending">
                            {order.status}
                          </span>
                        </td>
                        <td>{order.delivery}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* CONTACT SUPPORT PAGE */}
        {activePage === 'support' && (
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-tag">WE ARE HERE TO HELP</span>
                <h2>Contact Support ðŸŽ§</h2>
                <p>Send a message to the AgriConnect support team.</p>
              </div>
            </div>

            <form
              className="support-form"
              onSubmit={event => {
                event.preventDefault()

                if (!supportForm.subject.trim() || !supportForm.message.trim()) {
                  return
                }

                setSupportMessages(previous => [
                  ...previous,
                  {
                    id: Date.now(),
                    ...supportForm,
                    date: new Date().toLocaleString()
                  }
                ])

                setSupportForm({
                  category: 'Order and Delivery',
                  subject: '',
                  message: ''
                })

                setSupportSuccess('Your support request has been submitted!')
              }}
            >
              <label>Issue Category</label>
              <select
                value={supportForm.category}
                onChange={event =>
                  setSupportForm(previous => ({
                    ...previous,
                    category: event.target.value
                  }))
                }
              >
                <option>Order and Delivery</option>
                <option>Supply Requests</option>
                <option>Quotations</option>
                <option>Account and Profile</option>
                <option>Technical Problem</option>
                <option>Other</option>
              </select>

              <label>Subject</label>
              <input
                type="text"
                value={supportForm.subject}
                onChange={event =>
                  setSupportForm(previous => ({
                    ...previous,
                    subject: event.target.value
                  }))
                }
                placeholder="Briefly describe your issue"
                maxLength={120}
                required
              />

              <label>Message</label>
              <textarea
                value={supportForm.message}
                onChange={event =>
                  setSupportForm(previous => ({
                    ...previous,
                    message: event.target.value
                  }))
                }
                placeholder="Explain how we can help..."
                rows="6"
                maxLength={2000}
                required
              />

              <button type="submit" className="primary-button">
                Submit Support Request
              </button>
            </form>

            {supportSuccess && (
              <p className="success-message">{supportSuccess}</p>
            )}

            {supportMessages.length > 0 && (
              <div className="support-history">
                <h3>My Submitted Requests</h3>
                {supportMessages.map(message => (
                  <div key={message.id} className="content-card">
                    <strong>{message.subject}</strong>
                    <p>{message.category}</p>
                    <p>{message.message}</p>
                    <small>{message.date} Â· Submitted</small>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* FOOTER */}
        <footer className="dashboard-footer">
          <span>Â© 2026 AgriConnect Farmer Portal</span>
          <span>Empowering Sri Lankan Farmers ðŸŒ±</span>
        </footer>


      </main>

      {/* CREATE / EDIT REQUEST MODAL */}
      {showRequestForm && (
        <div className="modal-overlay">

          <div className="request-modal">

            <div className="modal-heading">

              <div>
                <span className="welcome-tag">
                  FARMER SERVICES
                </span>

                <h2>
                  {editingRequestId !== null
                    ? 'Edit Supply Request'
                    : 'New Supply Request'}
                </h2>

                <p>
                  {editingRequestId !== null
                    ? 'Update the details of your supply request.'
                    : 'Enter the details of the supplies you need.'}
                </p>
              </div>

              <button
                className="modal-close"
                type="button"
                onClick={closeRequestForm}
                disabled={submitting}
              >
                Ã—
              </button>

            </div>

            <form onSubmit={handleSupplyRequestSubmit}>

              <label htmlFor="itemName">
                Item Name
              </label>

              <input
                id="itemName"
                name="itemName"
                type="text"
                placeholder="e.g. Organic Fertilizer"
                value={formData.itemName}
                onChange={handleInputChange}
                maxLength={100}
                required
              />

              <div className="form-row">

                <div>
                  <label htmlFor="quantity">
                    Quantity
                  </label>

                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="0.01"
                    max="1000000"
                    step="0.01"
                    placeholder="e.g. 50"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="unit">
                    Unit
                  </label>

                  <select
                    id="unit"
                    name="unit"
                    value={formData.unit}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="kg">Kilograms (kg)</option>
                    <option value="g">Grams (g)</option>
                    <option value="litres">Litres</option>
                    <option value="packets">Packets</option>
                    <option value="units">Units</option>
                    <option value="bags">Bags</option>
                    <option value="pieces">Pieces</option>
                  </select>
                </div>

              </div>

              <label htmlFor="deliveryLocation">
                Delivery Location
              </label>

              <input
                id="deliveryLocation"
                name="deliveryLocation"
                type="text"
                placeholder="Enter your delivery location"
                value={formData.deliveryLocation}
                onChange={handleInputChange}
                maxLength={200}
                required
              />

              <label htmlFor="preferredDate">
                Preferred Delivery Date
              </label>

              <input
                id="preferredDate"
                name="preferredDate"
                type="date"
                min={new Date().toLocaleDateString('en-CA')}
                value={formData.preferredDate}
                onChange={handleInputChange}
                required
              />

              {formError && (
                <p className="form-error">
                  {formError}
                </p>
              )}

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeRequestForm}
                  disabled={submitting}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Saving...'
                    : editingRequestId !== null
                      ? 'Save Changes'
                      : 'Submit Request'}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* EDIT FARMER PROFILE MODAL */}
      {showProfileForm && (
        <div className="modal-overlay">

          <div className="request-modal">

            <div className="modal-heading">

              <div>
                <span className="welcome-tag">
                  ACCOUNT SETTINGS
                </span>

                <h2>Edit Farmer Profile</h2>

                <p>
                  Update your registered account information.
                </p>
              </div>

              <button
                className="modal-close"
                type="button"
                onClick={closeProfileForm}
                disabled={savingProfile}
              >
                Ã—
              </button>

            </div>

            <form onSubmit={handleProfileSubmit}>

              <label htmlFor="profileFullName">
                Full Name
              </label>

              <input
                id="profileFullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={profileData.fullName}
                onChange={handleProfileInputChange}
                maxLength={100}
                required
              />

              <label htmlFor="profileEmail">
                Email Address
              </label>

              <input
                id="profileEmail"
                name="email"
                type="email"
                placeholder="Enter your email address"
                value={profileData.email}
                onChange={handleProfileInputChange}
                maxLength={150}
                required
              />

              <label htmlFor="profilePhoneNumber">
                Phone Number
              </label>

              <input
                id="profilePhoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder="Enter your phone number"
                value={profileData.phoneNumber}
                onChange={handleProfileInputChange}
                maxLength={20}
              />

              <label htmlFor="profileLocation">
                Location
              </label>

              <input
                id="profileLocation"
                name="location"
                type="text"
                placeholder="Enter your location"
                value={profileData.location}
                onChange={handleProfileInputChange}
                maxLength={200}
                required
              />

              {profileError && (
                <p className="form-error">
                  {profileError}
                </p>
              )}

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeProfileForm}
                  disabled={savingProfile}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={savingProfile}
                >
                  {savingProfile
                    ? 'Saving...'
                    : 'Save Profile'}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* SUPPLY REQUEST DETAILS MODAL */}
      {selectedRequest && (
        <div className="modal-overlay">

          <div className="request-modal">

            <div className="modal-heading">

              <div>
                <span className="welcome-tag">
                  REQUEST INFORMATION
                </span>

                <h2>Supply Request Details</h2>

                <p>
                  Complete information about your request.
                </p>
              </div>

              <button
                className="modal-close"
                type="button"
                onClick={closeRequestDetails}
              >
                Ã—
              </button>

            </div>

            <div className="profile-details">

              <div>
                <span>Request ID</span>
                <strong>#{selectedRequest.id}</strong>
              </div>

              <div>
                <span>Item Name</span>
                <strong>{selectedRequest.itemName}</strong>
              </div>

              <div>
                <span>Quantity</span>
                <strong>
                  {selectedRequest.quantity} {selectedRequest.unit}
                </strong>
              </div>

              <div>
                <span>Delivery Location</span>
                <strong>
                  {selectedRequest.deliveryLocation}
                </strong>
              </div>

              <div>
                <span>Preferred Delivery Date</span>
                <strong>
                  {formatDate(selectedRequest.preferredDate)}
                </strong>
              </div>

              <div>
                <span>Date Created</span>
                <strong>
                  {formatDate(selectedRequest.createdAt)}
                </strong>
              </div>

              <div>
                <span>Current Status</span>
                <strong>{selectedRequest.status}</strong>
              </div>

            </div>

            {/* REQUEST STATUS TIMELINE */}
            <div className="request-timeline">

              <h3>Request Progress</h3>

              {(() => {
                const progress = getRequestProgress(
                  selectedRequest.status
                )

                if (progress.rejected) {
                  return (
                    <div className="timeline-rejected">

                      <span>âœ•</span>

                      <div>
                        <strong>Request Rejected</strong>
                        <p>
                          This request was not approved.
                        </p>
                      </div>

                    </div>
                  )
                }

                return (
                  <div className="timeline-stages">

                    {progress.stages.map((stage, index) => (
                      <div
                        key={stage}
                        className={`timeline-stage ${
                          index <= progress.currentIndex
                            ? 'completed'
                            : ''
                        }`}
                      >

                        <div className="timeline-marker">
                          {index < progress.currentIndex
                            ? 'âœ“'
                            : index === progress.currentIndex
                              ? 'â—'
                              : index + 1}
                        </div>

                        <strong>{stage}</strong>

                      </div>
                    ))}

                  </div>
                )
              })()}

            </div>

            <div className="modal-actions">

              <button
                type="button"
                className="cancel-button"
                onClick={closeRequestDetails}
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  )
}

export default App
