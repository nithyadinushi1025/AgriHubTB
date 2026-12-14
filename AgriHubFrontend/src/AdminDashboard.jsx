
import { useState } from 'react'
import './AdminDashboard.css'

function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('Overview')

  const [adminProfile, setAdminProfile] = useState({
    fullName: 'System Administrator',
    email: 'admin@agriconnect.lk',
    phone: '',
    role: 'Platform Administrator'
  })

  const [adminProfileMessage, setAdminProfileMessage] = useState('')

  const [users, setUsers] = useState([
    { id: 1, name: 'Kasun Perera', email: 'kasun@gmail.com', role: 'Farmer', status: 'Active' },
    { id: 2, name: 'Green Valley Supplies', email: 'green@gmail.com', role: 'Supplier', status: 'Active' },
    { id: 3, name: 'Nimal Silva', email: 'nimal@gmail.com', role: 'Officer', status: 'Active' },
    { id: 4, name: 'Amali Fernando', email: 'amali@gmail.com', role: 'Farmer', status: 'Pending' },
    { id: 5, name: 'Fresh Harvest Ltd', email: 'fresh@gmail.com', role: 'Supplier', status: 'Active' }
  ])

  const [issues] = useState([
    { id: 1, title: 'Delayed supplier quotation', category: 'Supplier', status: 'Open' },
    { id: 2, title: 'Unable to confirm order', category: 'Farmer', status: 'Investigating' },
    { id: 3, title: 'Account verification request', category: 'Account', status: 'Open' }
  ])

  const [activities] = useState([
    'New farmer account registered',
    'Supplier submitted a quotation',
    'Agriculture Officer approved a request',
    'Farmer confirmed an order',
    'New crop listing published'
  ])

  const [transactions] = useState([
    { id: 'TR001', user: 'Kasun Perera', type: 'Supply Order', amount: 'Rs. 25,000', status: 'Completed' },
    { id: 'TR002', user: 'Green Valley Supplies', type: 'Quotation', amount: 'Rs. 18,500', status: 'Pending' },
    { id: 'TR003', user: 'Fresh Harvest Ltd', type: 'Supply Order', amount: 'Rs. 32,000', status: 'Completed' }
  ])
  const [quotations, setQuotations] = useState([
    {
      id: 1,
      farmer: 'Kasun Perera',
      supplier: 'Green Valley Supplies',
      item: 'Organic Fertilizer',
      price: 12500,
      delivery: '3 days',
      status: 'Pending'
    },
    {
      id: 2,
      farmer: 'Nimal Silva',
      supplier: 'Lanka Seed Centre',
      item: 'Rice Seeds',
      price: 8500,
      delivery: '2 days',
      status: 'Approved'
    },
    {
      id: 3,
      farmer: 'Amara Fernando',
      supplier: 'AgroTech Solutions',
      item: 'Water Pump',
      price: 37000,
      delivery: '5 days',
      status: 'Pending'
    }
  ])

  function updateQuotationStatus(id, status) {
    setQuotations(previous =>
      previous.map(quotation =>
        quotation.id === id
          ? { ...quotation, status }
          : quotation
      )
    )
  }

  const [search, setSearch] = useState('')

  const reportTypes = [
    'Users Report',
    'Farmers Report',
    'Suppliers Report',
    'Officers Report',
    'Quotations Report',
    'Transactions Report'
  ]

  function downloadReport(type) {
    let headers = []
    let rows = []

    if (type === 'Users Report') {
      headers = ['ID', 'Name', 'Email', 'Role', 'Status']
      rows = users.map(user => [
        user.id, user.name, user.email, user.role, user.status
      ])
    } else if (type === 'Farmers Report') {
      headers = ['ID', 'Name', 'Email', 'Status']
      rows = users.filter(user => user.role === 'Farmer')
        .map(user => [user.id, user.name, user.email, user.status])
    } else if (type === 'Suppliers Report') {
      headers = ['ID', 'Name', 'Email', 'Status']
      rows = users.filter(user => user.role === 'Supplier')
        .map(user => [user.id, user.name, user.email, user.status])
    } else if (type === 'Officers Report') {
      headers = ['ID', 'Name', 'Email', 'Status']
      rows = users.filter(user => user.role === 'Officer')
        .map(user => [user.id, user.name, user.email, user.status])
    } else if (type === 'Quotations Report') {
      headers = ['ID', 'Farmer', 'Supplier', 'Item', 'Price', 'Delivery', 'Status']
      rows = quotations.map(q => [
        q.id, q.farmer, q.supplier, q.item, q.price, q.delivery, q.status
      ])
    } else if (type === 'Transactions Report') {
      headers = ['ID', 'User', 'Type', 'Amount', 'Status']
      rows = transactions.map(t => [
        t.id, t.user, t.type, t.amount, t.status
      ])
    }

    const escapeCSV = value =>
      `"${String(value ?? '').replace(/"/g, '""')}"`

    const csvContent = [
      headers.map(escapeCSV).join(','),
      ...rows.map(row => row.map(escapeCSV).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `${type.toLowerCase().replaceAll(' ', '-')}.csv`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const filteredUsers = users.filter(user =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const progressData = [
    {
      title: 'User Registrations',
      value: users.length,
      description: 'Registered platform accounts',
      icon: '👥'
    },
    {
      title: 'Supply Requests',
      value: 24,
      description: 'Requests submitted by farmers',
      icon: '📋'
    },
    {
      title: 'Quotations Submitted',
      value: quotations.length,
      description: 'Supplier quotations recorded',
      icon: '📑'
    },
    {
      title: 'Approved Quotations',
      value: quotations.filter(q => q.status === 'Approved').length,
      description: 'Quotations approved',
      icon: '✅'
    },
    {
      title: 'Completed Orders',
      value: 12,
      description: 'Orders successfully completed',
      icon: '🚚'
    }
  ]

  function updateRole(id, role) {
    setUsers(previous =>
      previous.map(user =>
        user.id === id ? { ...user, role } : user
      )
    )
  }

  function toggleStatus(id) {
    setUsers(previous =>
      previous.map(user =>
        user.id === id
          ? { ...user, status: user.status === 'Active' ? 'Suspended' : 'Active' }
          : user
      )
    )
  }

  function handleAdminProfileChange(event) {
    const { name, value } = event.target

    setAdminProfile(previous => ({
      ...previous,
      [name]: value
    }))
  }

  function handleAdminProfileSubmit(event) {
    event.preventDefault()
    setAdminProfileMessage('Profile updated successfully!')
  }

  const menuItems = [
  'Overview',
  'User Management',
  'Quotations',
  'Transactions',
  'Progress Tracking',
  'Platform Activity',
  'Operational Issues',
  'Reports',
  'Admin Profile'
]

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>AgriConnect</h2>
          <span>Administration</span>
        </div>

        <div className="admin-menu">
          {menuItems.map(item => (
            <button
              key={item}
              className={activeTab === item ? 'admin-menu-active' : ''}
              onClick={() => setActiveTab(item)}
            >
              {item === 'Overview' && '▦'}
              {item === 'User Management' && '♙'}
              {item === 'Transactions' && '▤'}
              {item === 'Quotations' && '▤'}
              {item === 'Progress Tracking' && '📊'}
              {item === 'Reports' && '▧'}
              {item === 'Admin Profile' && '♙'}
              {item === 'Platform Activity' && '◷'}
              {item === 'Operational Issues' && '⚠'}
              <span>{item}</span>
            </button>
          ))}
        </div>

        <div className="admin-sidebar-bottom">
          <strong>Admin Account</strong>
          <span>System Administrator</span>
        </div>

        <button
          className="admin-logout-button"
          onClick={onLogout}
          type="button"
        >
          <span>↪</span>
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>{activeTab}</h1>
            <p>Manage and monitor the AgriConnect platform.</p>
          </div>
          <div className="admin-profile">
            <span>Administrator</span>
            <div className="admin-avatar">A</div>
          </div>
        </header>

        {activeTab === 'Overview' && (
          <>
            <section className="admin-welcome">
              <div>
                <h2>Welcome, Administrator!</h2>
                <p>Here's what's happening across AgriConnect today.</p>
              </div>
              <span>ADMIN CONTROL PANEL</span>
            </section>

            <section className="admin-stats">
              <div className="admin-stat-card">
                <span>Total Users</span>
                <h2>{users.length}</h2>
                <small>Registered platform users</small>
              </div>
              <div className="admin-stat-card">
                <span>Farmers</span>
                <h2>{users.filter(u => u.role === 'Farmer').length}</h2>
                <small>Farmer accounts</small>
              </div>
              <div className="admin-stat-card">
                <span>Suppliers</span>
                <h2>{users.filter(u => u.role === 'Supplier').length}</h2>
                <small>Supplier accounts</small>
              </div>
              <div className="admin-stat-card">
                <span>Open Issues</span>
                <h2>{issues.filter(i => i.status === 'Open').length}</h2>
                <small>Require attention</small>
              </div>
            </section>

            <section className="admin-content-grid">
              <div className="admin-panel">
                <h3>Recent Platform Activity</h3>
                {activities.map((activity, index) => (
                  <div className="admin-activity" key={index}>
                    <span className="activity-dot"></span>
                    <p>{activity}</p>
                  </div>
                ))}
              </div>

              <div className="admin-panel">
                <h3>Platform Overview</h3>
                <div className="admin-overview-item">
                  <span>Active accounts</span>
                  <strong>{users.filter(u => u.status === 'Active').length}</strong>
                </div>
                <div className="admin-overview-item">
                  <span>Pending accounts</span>
                  <strong>{users.filter(u => u.status === 'Pending').length}</strong>
                </div>
                <div className="admin-overview-item">
                  <span>Total transactions</span>
                  <strong>{transactions.length}</strong>
                </div>
                <div className="admin-overview-item">
                  <span>Operational issues</span>
                  <strong>{issues.length}</strong>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'User Management' && (
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h3>User Management</h3>
                <p>Manage accounts and assign platform roles.</p>
              </div>
              <input
                className="admin-search"
                placeholder="Search users..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <select
                          value={user.role}
                          onChange={e => updateRole(user.id, e.target.value)}
                        >
                          <option>Farmer</option>
                          <option>Supplier</option>
                          <option>Officer</option>
                          <option>Admin</option>
                        </select>
                      </td>
                      <td>
                        <span className={`admin-status ${user.status.toLowerCase()}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="admin-action-button"
                          onClick={() => toggleStatus(user.id)}
                        >
                          {user.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* QUOTATION MONITORING */}
        {activeTab === 'Quotations' && (
          <section className="admin-panel">

            <div className="admin-panel-heading">
              <div>
                <h3>Quotation Monitoring</h3>
                <p>Review and manage supplier quotations.</p>
              </div>
            </div>

            <div className="admin-stats">
              <div className="admin-stat-card">
                <span>Total Quotations</span>
                <h2>{quotations.length}</h2>
              </div>

              <div className="admin-stat-card">
                <span>Pending</span>
                <h2>
                  {quotations.filter(q => q.status === 'Pending').length}
                </h2>
              </div>

              <div className="admin-stat-card">
                <span>Approved</span>
                <h2>
                  {quotations.filter(q => q.status === 'Approved').length}
                </h2>
              </div>

              <div className="admin-stat-card">
                <span>Rejected</span>
                <h2>
                  {quotations.filter(q => q.status === 'Rejected').length}
                </h2>
              </div>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Farmer</th>
                    <th>Supplier</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Delivery</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {quotations.map(quotation => (
                    <tr key={quotation.id}>
                      <td>{quotation.farmer}</td>
                      <td>{quotation.supplier}</td>
                      <td>{quotation.item}</td>
                      <td>Rs. {quotation.price.toLocaleString()}</td>
                      <td>{quotation.delivery}</td>
                      <td>
                        <span className={`admin-status ${quotation.status.toLowerCase()}`}>
                          {quotation.status}
                        </span>
                      </td>
                      <td>
                        {quotation.status === 'Pending' ? (
                          <div className="admin-quotation-actions">
                            <button
                              className="admin-action-button"
                              onClick={() =>
                                updateQuotationStatus(quotation.id, 'Approved')
                              }
                            >
                              Approve
                            </button>

                            <button
                              className="admin-action-button admin-reject-button"
                              onClick={() =>
                                updateQuotationStatus(quotation.id, 'Rejected')
                              }
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span>Reviewed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </section>
        )}

        {/* PROGRESS TRACKING */}
        {activeTab === 'Progress Tracking' && (
          <section className="admin-panel">

            <div className="admin-panel-heading">
              <div>
                <h3>Platform Progress Tracking</h3>
                <p>Monitor AgriConnect's overall operational progress.</p>
              </div>
            </div>

            <div className="admin-progress-grid">
              {progressData.map((item, index) => (
                <div className="admin-progress-card" key={index}>
                  <div className="admin-progress-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>
                  <h2>{item.value}</h2>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

            <div className="admin-progress-summary">
              <h3>Account Status Overview</h3>

              <div className="admin-overview-item">
                <span>Active Accounts</span>
                <strong>
                  {users.filter(u => u.status === 'Active').length}
                </strong>
              </div>

              <div className="admin-overview-item">
                <span>Pending Accounts</span>
                <strong>
                  {users.filter(u => u.status === 'Pending').length}
                </strong>
              </div>

              <div className="admin-overview-item">
                <span>Suspended Accounts</span>
                <strong>
                  {users.filter(u => u.status === 'Suspended').length}
                </strong>
              </div>

              <div className="admin-overview-item">
                <span>Rejected Quotations</span>
                <strong>
                  {quotations.filter(q => q.status === 'Rejected').length}
                </strong>
              </div>
            </div>

          </section>
        )}

        {activeTab === 'Transactions' && (
          <section className="admin-panel">
            <h3>Transaction Monitoring</h3>
            <p>Monitor platform orders and transaction records.</p>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>User</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(transaction => (
                    <tr key={transaction.id}>
                      <td>{transaction.id}</td>
                      <td>{transaction.user}</td>
                      <td>{transaction.type}</td>
                      <td>{transaction.amount}</td>
                      <td>
                        <span className={`admin-status ${transaction.status.toLowerCase()}`}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ADMIN REPORTS */}
        {activeTab === 'Reports' && (
          <section className="admin-panel">

            <div className="admin-panel-heading">
              <div>
                <h3>Platform Reports</h3>
                <p>Generate and download AgriConnect management reports.</p>
              </div>
            </div>

            <div className="admin-report-summary">
              <div>
                <span>Total Users</span>
                <strong>{users.length}</strong>
              </div>

              <div>
                <span>Total Quotations</span>
                <strong>{quotations.length}</strong>
              </div>

              <div>
                <span>Total Transactions</span>
                <strong>{transactions.length}</strong>
              </div>
            </div>

            <div className="admin-report-grid">
              {reportTypes.map(type => (
                <div className="admin-report-card" key={type}>
                  <div className="admin-report-icon">📊</div>

                  <h3>{type}</h3>

                  <p>
                    Download a CSV file containing the current
                    {` ${type.toLowerCase()}`} data.
                  </p>

                  <button
                    className="admin-action-button"
                    onClick={() => downloadReport(type)}
                  >
                    ↓ Download CSV
                  </button>
                </div>
              ))}
            </div>

          </section>
        )}

        {/* ADMIN PROFILE */}
        {activeTab === 'Admin Profile' && (
          <section className="admin-panel">

            <div className="admin-panel-heading">
              <div>
                <h3>Administrator Profile</h3>
                <p>View and manage your administrator account details.</p>
              </div>
            </div>

            <div className="admin-profile-page">

              <div className="admin-profile-card">
                <div className="admin-profile-large-avatar">
                  {adminProfile.fullName.charAt(0).toUpperCase()}
                </div>

                <h2>{adminProfile.fullName}</h2>
                <p>{adminProfile.role}</p>

                <span>Administrator Account</span>
              </div>

              <form
                className="admin-profile-form"
                onSubmit={handleAdminProfileSubmit}
              >
                <h3>Personal Information</h3>

                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={adminProfile.fullName}
                  onChange={handleAdminProfileChange}
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={adminProfile.email}
                  onChange={handleAdminProfileChange}
                  required
                />

                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={adminProfile.phone}
                  onChange={handleAdminProfileChange}
                  placeholder="Enter phone number"
                />

                <label>Administrator Role</label>
                <input
                  type="text"
                  value={adminProfile.role}
                  disabled
                />

                <button type="submit" className="admin-action-button">
                  Save Profile
                </button>

                {adminProfileMessage && (
                  <p className="admin-profile-success">
                    {adminProfileMessage}
                  </p>
                )}
              </form>

            </div>
          </section>
        )}

        {activeTab === 'Platform Activity' && (
          <section className="admin-panel">
            <h3>Platform Activity Log</h3>
            <p>Recent activities recorded across AgriConnect.</p>
            {activities.map((activity, index) => (
              <div className="admin-activity" key={index}>
                <span className="activity-dot"></span>
                <p>{activity}</p>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'Operational Issues' && (
          <section className="admin-panel">
            <h3>Operational Issues</h3>
            <p>Review reported problems and operational requests.</p>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Issue ID</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {issues.map(issue => (
                    <tr key={issue.id}>
                      <td>ISS-{issue.id}</td>
                      <td>{issue.title}</td>
                      <td>{issue.category}</td>
                      <td>
                        <span className="admin-status pending">{issue.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default AdminDashboard
