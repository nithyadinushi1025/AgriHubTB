
import { useState } from 'react'
import './OfficerDashboard.css'

function OfficerDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('Overview')

  const [requests, setRequests] = useState([
    {
      id: 1,
      farmer: 'Kasun Perera',
      item: 'Organic Fertilizer',
      quantity: '50 kg',
      location: 'Matara',
      supplier: 'Green Agro Supplies',
      price: 12500,
      delivery: '3 days',
      status: 'Pending Review',
      reason: '',
      recommendation: ''
    },
    {
      id: 2,
      farmer: 'Nimal Silva',
      item: 'Rice Seeds',
      quantity: '25 kg',
      location: 'Weligama',
      supplier: 'Lanka Seed Centre',
      price: 8500,
      delivery: '2 days',
      status: 'Approved',
      reason: '',
      recommendation: 'Use certified seeds suitable for the current season.'
    },
    {
      id: 3,
      farmer: 'Amara Fernando',
      item: 'Water Pump',
      quantity: '2 units',
      location: 'Akuressa',
      supplier: 'AgroTech Solutions',
      price: 37000,
      delivery: '5 days',
      status: 'Pending Review',
      reason: '',
      recommendation: ''
    },
    {
      id: 4,
      farmer: 'Saman Kumara',
      item: 'Pesticide',
      quantity: '10 litres',
      location: 'Kamburupitiya',
      supplier: 'Farm Care Lanka',
      price: 6500,
      delivery: '2 days',
      status: 'Rejected',
      reason: 'Product compliance documents are incomplete.',
      recommendation: ''
    }
  ])

  const [selectedRequest, setSelectedRequest] = useState(null)
  const [reviewReason, setReviewReason] = useState('')
  const [recommendation, setRecommendation] = useState('')

  function reviewRequest(action) {
    if (!selectedRequest) return

    if (action === 'Rejected' && !reviewReason.trim()) {
      alert('Please provide a reason for rejection.')
      return
    }

    setRequests(previous =>
      previous.map(request =>
        request.id === selectedRequest.id
          ? {
              ...request,
              status: action,
              reason: action === 'Rejected' ? reviewReason : '',
              recommendation
            }
          : request
      )
    )

    setSelectedRequest(null)
    setReviewReason('')
    setRecommendation('')

    alert(`Quotation ${action.toLowerCase()} successfully!`)
  }

  const pending = requests.filter(
    request => request.status === 'Pending Review'
  ).length

  const approved = requests.filter(
    request => request.status === 'Approved'
  ).length

  const rejected = requests.filter(
    request => request.status === 'Rejected'
  ).length

  const navigation = [
    'Overview',
    'Assigned Requests',
    'Approved',
    'Rejected',
    'Recommendations'
  ]

  const displayedRequests = activeTab === 'Assigned Requests'
    ? requests
    : activeTab === 'Approved' || activeTab === 'Rejected'
      ? requests.filter(request => request.status === activeTab)
      : requests.filter(request => request.recommendation)

  return (
    <div className="officer-layout">
      <aside className="officer-sidebar">
        <h2>AgriConnect</h2>
        <p className="officer-role">AGRICULTURE OFFICER</p>

        <nav>
          {navigation.map(item => (
            <button
              key={item}
              className={activeTab === item ? 'active' : ''}
              onClick={() => {
                setActiveTab(item)
                setSelectedRequest(null)
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="officer-sidebar-bottom">
          <strong>Demo Officer</strong>
          <span>Matara District</span>
        </div>

        <button
          className="officer-logout-button"
          onClick={onLogout}
          type="button"
        >
          <span>↪</span>
          Logout
        </button>
      </aside>

      <main className="officer-main">
        <header className="officer-header">
          <div>
            <h1>{activeTab}</h1>
            <p>Review agricultural requests and support farmers.</p>
          </div>
          <div className="officer-avatar">O</div>
        </header>

        {activeTab === 'Overview' && (
          <>
            <section className="officer-welcome">
              <h2>Welcome, Agriculture Officer!</h2>
              <p>
                Monitor assigned requests, review supplier quotations
                and provide recommendations to farmers.
              </p>
            </section>

            <section className="officer-stats">
              <div className="officer-stat">
                <span>Total Assigned Requests</span>
                <h2>{requests.length}</h2>
              </div>
              <div className="officer-stat">
                <span>Pending Reviews</span>
                <h2>{pending}</h2>
              </div>
              <div className="officer-stat">
                <span>Approved</span>
                <h2>{approved}</h2>
              </div>
              <div className="officer-stat">
                <span>Rejected</span>
                <h2>{rejected}</h2>
              </div>
            </section>

            <section className="officer-panel">
              <h2>Requests Awaiting Review</h2>

              {requests.filter(r => r.status === 'Pending Review').map(request => (
                <div className="officer-list-row" key={request.id}>
                  <div>
                    <strong>{request.item}</strong>
                    <p>{request.farmer} · {request.location}</p>
                  </div>
                  <button onClick={() => {
                    setSelectedRequest(request)
                    setActiveTab('Assigned Requests')
                  }}>
                    Review
                  </button>
                </div>
              ))}
            </section>
          </>
        )}

        {activeTab !== 'Overview' && activeTab !== 'Recommendations' && (
          <section className="officer-panel">
            <h2>{activeTab}</h2>

            {displayedRequests.length === 0 && (
              <p>No requests found in this section.</p>
            )}

            {displayedRequests.map(request => (
              <div className="officer-request" key={request.id}>
                <div>
                  <h3>{request.item}</h3>
                  <p>Farmer: {request.farmer}</p>
                  <p>Quantity: {request.quantity}</p>
                  <p>Location: {request.location}</p>
                  <p>Supplier: {request.supplier}</p>
                  <p>Quotation: Rs. {request.price.toLocaleString()}</p>
                  <p>Estimated delivery: {request.delivery}</p>
                  <span className={`officer-status ${request.status.toLowerCase().replaceAll(' ', '-')}`}>
                    {request.status}
                  </span>
                  {request.reason && <p>Reason: {request.reason}</p>}
                </div>

                {request.status === 'Pending Review' && (
                  <button onClick={() => setSelectedRequest(request)}>
                    Review Quotation
                  </button>
                )}
              </div>
            ))}
          </section>
        )}

        {activeTab === 'Recommendations' && (
          <section className="officer-panel">
            <h2>Farmer Recommendations</h2>

            {requests.filter(r => r.recommendation).map(request => (
              <div className="officer-list-row" key={request.id}>
                <div>
                  <strong>{request.farmer} – {request.item}</strong>
                  <p>{request.recommendation}</p>
                </div>
              </div>
            ))}

            {requests.every(r => !r.recommendation) && (
              <p>No recommendations have been added yet.</p>
            )}
          </section>
        )}

        {selectedRequest && (
          <div className="officer-modal-overlay">
            <div className="officer-modal">
              <h2>Review Supplier Quotation</h2>

              <p><strong>Farmer:</strong> {selectedRequest.farmer}</p>
              <p><strong>Item:</strong> {selectedRequest.item}</p>
              <p><strong>Supplier:</strong> {selectedRequest.supplier}</p>
              <p><strong>Quantity:</strong> {selectedRequest.quantity}</p>
              <p><strong>Price:</strong> Rs. {selectedRequest.price.toLocaleString()}</p>
              <p><strong>Delivery:</strong> {selectedRequest.delivery}</p>

              <label>Rejection reason (required only when rejecting)</label>
              <textarea
                value={reviewReason}
                onChange={event => setReviewReason(event.target.value)}
                placeholder="Explain the reason for rejection..."
              />

              <label>Recommendation for Farmer</label>
              <textarea
                value={recommendation}
                onChange={event => setRecommendation(event.target.value)}
                placeholder="Enter agricultural advice or recommendations..."
              />

              <div className="officer-modal-actions">
                <button onClick={() => setSelectedRequest(null)}>
                  Cancel
                </button>
                <button onClick={() => reviewRequest('Rejected')}>
                  Reject
                </button>
                <button onClick={() => reviewRequest('Approved')}>
                  Approve
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default OfficerDashboard
