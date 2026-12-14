
import { useState } from 'react'
import './SupplierDashboard.css'

function SupplierDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('Overview')

  const [requests, setRequests] = useState([
    {
      id: 1,
      farmer: 'Kasun Perera',
      item: 'Organic Fertilizer',
      quantity: '50 kg',
      location: 'Matara',
      date: '2027-01-10',
      status: 'New'
    },
    {
      id: 2,
      farmer: 'Nimal Silva',
      item: 'Rice Seeds',
      quantity: '25 kg',
      location: 'Weligama',
      date: '2027-01-15',
      status: 'New'
    },
    {
      id: 3,
      farmer: 'Amara Fernando',
      item: 'Water Pump',
      quantity: '2 units',
      location: 'Akuressa',
      date: '2026-12-20',
      status: 'Quoted'
    }
  ])

  const [inventory] = useState([
    { id: 1, name: 'Organic Fertilizer', stock: 250, unit: 'kg' },
    { id: 2, name: 'Rice Seeds', stock: 150, unit: 'kg' },
    { id: 3, name: 'Water Pumps', stock: 12, unit: 'units' },
    { id: 4, name: 'Pesticide', stock: 80, unit: 'litres' }
  ])

  const [selectedRequest, setSelectedRequest] = useState(null)
  const [quotation, setQuotation] = useState({
    price: '',
    stock: '',
    deliveryDays: ''
  })

  const [quotes, setQuotes] = useState([
    {
      id: 1,
      item: 'Water Pump',
      farmer: 'Amara Fernando',
      price: 18500,
      status: 'Submitted'
    }
  ])

  const [deliveries, setDeliveries] = useState([
    {
      id: 1,
      item: 'Water Pump',
      farmer: 'Amara Fernando',
      location: 'Akuressa',
      status: 'Processing'
    }
  ])

  function submitQuotation(event) {
    event.preventDefault()

    if (!selectedRequest) return

    setQuotes(previous => [
      ...previous,
      {
        id: Date.now(),
        item: selectedRequest.item,
        farmer: selectedRequest.farmer,
        price: Number(quotation.price),
        status: 'Submitted'
      }
    ])

    setRequests(previous =>
      previous.map(request =>
        request.id === selectedRequest.id
          ? { ...request, status: 'Quoted' }
          : request
      )
    )

    setSelectedRequest(null)
    setQuotation({
      price: '',
      stock: '',
      deliveryDays: ''
    })

    alert('Quotation submitted successfully!')
  }

  function updateDelivery(id, status) {
    setDeliveries(previous =>
      previous.map(delivery =>
        delivery.id === id
          ? { ...delivery, status }
          : delivery
      )
    )
  }

  const navigation = [
    'Overview',
    'Supply Requests',
    'Inventory',
    'My Quotations',
    'Deliveries'
  ]

  return (
    <div className="supplier-layout">

      <aside className="supplier-sidebar">
        <h2>AgriConnect</h2>
        <p className="supplier-role">SUPPLIER PORTAL</p>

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

        <div className="supplier-sidebar-bottom">
          <strong>Demo Supplier</strong>
          <span>Matara, Sri Lanka</span>
        </div>

        <button
          className="supplier-logout-button"
          onClick={onLogout}
          type="button"
        >
          <span>↪</span>
          Logout
        </button>
      </aside>

      <main className="supplier-main">

        <header className="supplier-header">
          <div>
            <h1>{activeTab}</h1>
            <p>Manage your agricultural supply business.</p>
          </div>
          <div className="supplier-avatar">S</div>
        </header>

        {activeTab === 'Overview' && (
          <>
            <section className="supplier-welcome">
              <h2>Welcome back, Supplier!</h2>
              <p>
                Manage farmer requests, quotations, inventory and deliveries
                from one place.
              </p>
            </section>

            <section className="supplier-stats">
              <div className="supplier-stat">
                <span>Total Requests</span>
                <h2>{requests.length}</h2>
              </div>
              <div className="supplier-stat">
                <span>New Requests</span>
                <h2>{requests.filter(r => r.status === 'New').length}</h2>
              </div>
              <div className="supplier-stat">
                <span>Quotations</span>
                <h2>{quotes.length}</h2>
              </div>
              <div className="supplier-stat">
                <span>Active Deliveries</span>
                <h2>{deliveries.length}</h2>
              </div>
            </section>

            <section className="supplier-panel">
              <h2>Recent Supply Requests</h2>
              {requests.slice(0, 3).map(request => (
                <div className="supplier-list-row" key={request.id}>
                  <div>
                    <strong>{request.item}</strong>
                    <p>{request.farmer} · {request.location}</p>
                  </div>
                  <span className="supplier-status">{request.status}</span>
                </div>
              ))}
            </section>
          </>
        )}

        {activeTab === 'Supply Requests' && (
          <section className="supplier-panel">
            <h2>Available Farmer Requests</h2>

            {requests.map(request => (
              <div className="supplier-request" key={request.id}>
                <div>
                  <h3>{request.item}</h3>
                  <p>Farmer: {request.farmer}</p>
                  <p>Quantity: {request.quantity}</p>
                  <p>Location: {request.location}</p>
                  <p>Preferred date: {request.date}</p>
                  <span className="supplier-status">{request.status}</span>
                </div>

                <button
                  disabled={request.status === 'Quoted'}
                  onClick={() => setSelectedRequest(request)}
                >
                  {request.status === 'Quoted' ? 'Quoted' : 'Submit Quotation'}
                </button>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'Inventory' && (
          <section className="supplier-panel">
            <h2>Inventory Management</h2>

            <table className="supplier-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Available Stock</th>
                  <th>Unit</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map(item => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.stock}</td>
                    <td>{item.unit}</td>
                    <td>
                      <span className="supplier-status">
                        {item.stock > 0 ? 'Available' : 'Out of Stock'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === 'My Quotations' && (
          <section className="supplier-panel">
            <h2>Submitted Quotations</h2>

            {quotes.map(quote => (
              <div className="supplier-list-row" key={quote.id}>
                <div>
                  <strong>{quote.item}</strong>
                  <p>Farmer: {quote.farmer}</p>
                  <p>Price: Rs. {quote.price.toLocaleString()}</p>
                </div>
                <span className="supplier-status">{quote.status}</span>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'Deliveries' && (
          <section className="supplier-panel">
            <h2>Delivery Management</h2>

            {deliveries.map(delivery => (
              <div className="supplier-request" key={delivery.id}>
                <div>
                  <h3>{delivery.item}</h3>
                  <p>Farmer: {delivery.farmer}</p>
                  <p>Location: {delivery.location}</p>
                  <p>Status: {delivery.status}</p>
                </div>

                <select
                  value={delivery.status}
                  onChange={event =>
                    updateDelivery(delivery.id, event.target.value)
                  }
                >
                  <option>Processing</option>
                  <option>Dispatched</option>
                  <option>Delivered</option>
                </select>
              </div>
            ))}
          </section>
        )}

        {selectedRequest && (
          <div className="supplier-modal-overlay">
            <form className="supplier-modal" onSubmit={submitQuotation}>
              <h2>Submit Quotation</h2>
              <p>{selectedRequest.item} – {selectedRequest.farmer}</p>

              <label>Price (LKR)</label>
              <input
                type="number"
                min="1"
                required
                value={quotation.price}
                onChange={event =>
                  setQuotation({ ...quotation, price: event.target.value })
                }
              />

              <label>Available Stock</label>
              <input
                type="number"
                min="1"
                required
                value={quotation.stock}
                onChange={event =>
                  setQuotation({ ...quotation, stock: event.target.value })
                }
              />

              <label>Estimated Delivery (Days)</label>
              <input
                type="number"
                min="1"
                required
                value={quotation.deliveryDays}
                onChange={event =>
                  setQuotation({ ...quotation, deliveryDays: event.target.value })
                }
              />

              <div className="supplier-modal-actions">
                <button type="button" onClick={() => setSelectedRequest(null)}>
                  Cancel
                </button>
                <button type="submit">Submit Quotation</button>
              </div>
            </form>
          </div>
        )}

      </main>
    </div>
  )
}

export default SupplierDashboard
