
import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:8080/api'
const fetchWithSession = (url, options = {}) => {
  return fetch(url, {
    ...options,
    credentials: 'include'
  })
}

function App() {
    // AUTHENTICATION STATES
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [loginUsername, setLoginUsername] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  // CHECK EXISTING LOGIN SESSION
  useEffect(() => {
    fetchWithSession(`${API}/auth/me`, {
      credentials: 'include'
    })
      .then(response => {
        if (!response.ok) throw new Error('Not logged in')
        return response.json()
      })
      .then(data => setUser(data))
      .catch(() => setUser(null))
      .finally(() => setAuthLoading(false))
  }, [])

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoginLoading(true)

    try {
      const response = await fetchWithSession(`${API}/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Invalid username or password')
      }

      setUser(data)
      setLoginPassword('')
    } catch (err) {
      setLoginError(err.message)
    } finally {
      setLoginLoading(false)
    }
  }

  // LOGOUT
  const handleLogout = async () => {
    try {
      await fetchWithSession(`${API}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      })
    } finally {
      setUser(null)
      setLoginPassword('')
    }
  }

  // CUSTOMER STATES
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)

  const emptyForm = {
    name: '',
    email: '',
    phone: '',
    address: ''
  }

  const [formData, setFormData] = useState(emptyForm)

  // PRODUCT STATES
  const [products, setProducts] = useState([])
  const [productLoading, setProductLoading] = useState(true)
  const [productError, setProductError] = useState('')
  const [showProductForm, setShowProductForm] = useState(false)
  const [productSaving, setProductSaving] = useState(false)
  const [productMessage, setProductMessage] = useState('')
  const [editingProductId, setEditingProductId] = useState(null)
   // AUDIT LOG STATES
  const [auditLogs, setAuditLogs] = useState([])
  const [auditLogLoading, setAuditLogLoading] = useState(false)
  // DATE WISE REPORT STATES
const [dateReport, setDateReport] = useState(null)
const [reportStartDate, setReportStartDate] = useState('')
const [reportEndDate, setReportEndDate] = useState('')
const [orderSearch, setOrderSearch] = useState('')
const [customerSearch, setCustomerSearch] = useState('')
const [productSearch, setProductSearch] = useState('')
const [selectedOrder, setSelectedOrder] = useState(null)

  const emptyProductForm = {
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: ''
  }

  const [productForm, setProductForm] = useState(emptyProductForm)
  // INVENTORY STATES
const [stockValues, setStockValues] = useState({})
const [stockSavingId, setStockSavingId] = useState(null)
const [inventoryMessage, setInventoryMessage] = useState('')

  // ORDER STATES
  const [orders, setOrders] = useState([])
  const [orderLoading, setOrderLoading] = useState(true)
  const [orderError, setOrderError] = useState('')
  const [orderMessage, setOrderMessage] = useState('')
  const [orderSaving, setOrderSaving] = useState(false)
  const [showOrderForm, setShowOrderForm] = useState(false)

  const [orderForm, setOrderForm] = useState({
    customerId: '',
    items: [{ productId: '', quantity: 1 }]
  })
  const [editingOrderId, setEditingOrderId] = useState(null)

  // FETCH CUSTOMERS
  const fetchCustomers = async () => {
    try {
      const response = await fetchWithSession(`${API}/customers`)
      if (!response.ok) throw new Error()

      const data = await response.json()
      setCustomers(data)
      setError('')
    } catch {
      setError('Could not connect to backend')
    } finally {
      setLoading(false)
    }
  }

   // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const response = await fetchWithSession(`${API}/products`)
      if (!response.ok) throw new Error()

      const data = await response.json()
      setProducts(data)
      setProductError('')
    } catch {
      setProductError('Could not connect to backend')
    } finally {
      setProductLoading(false)
    }
  }

  // FETCH ORDERS
  const fetchOrders = async () => {
    try {
      const response = await fetchWithSession(`${API}/orders`)
      if (!response.ok) throw new Error('Unable to fetch orders')

      const data = await response.json()
      setOrders(data)
      setOrderError('')
    } catch {
      setOrderError('Could not connect to orders API')
    } finally {
      setOrderLoading(false)
    }
  }

  // FETCH AUDIT LOGS
  const fetchAuditLogs = async () => {
    setAuditLogLoading(true)

    try {
      const response = await fetchWithSession(`${API}/audit-logs`)
      if (!response.ok) throw new Error()

      const data = await response.json()
      setAuditLogs(data)
    } catch {
      console.error('Could not load audit logs')
    } finally {
      setAuditLogLoading(false)
    }
  }

  // LOAD DATA AFTER LOGIN
  useEffect(() => {
    if (user) {
      fetchCustomers()
      fetchProducts()
      fetchOrders()

      if (user.role === 'ADMIN') {
        fetchAuditLogs()
      }
    }
  }, [user])

  // CUSTOMER FORM CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // PRODUCT FORM CHANGE
  const handleProductChange = (e) => {
    setProductForm({
      ...productForm,
      [e.target.name]: e.target.value
    })
  }

  // ADD / UPDATE CUSTOMER
  const handleSubmit = async (e) => {
    e.preventDefault()
setMessage('')

if (!formData.name.trim()) {
  setMessage('Please enter customer name')
  return
}

if (!formData.email.trim()) {
  setMessage('Please enter customer email')
  return
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

if (!emailPattern.test(formData.email)) {
  setMessage('Please enter a valid email address')
  return
}

if (!formData.phone.trim()) {
  setMessage('Please enter phone number')
  return
}

if (!/^\d{10}$/.test(String(formData.phone).trim())) {
  setMessage('Phone number must contain exactly 10 digits')
  return
}

setSaving(true)
    const isEditing = editingId !== null

    try {
      const response = await fetchWithSession(
        isEditing
          ? `${API}/customers/${editingId}`
          : `${API}/customers`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        }
      )

      if (!response.ok) throw new Error('Customer could not be saved')

      setFormData(emptyForm)
      setEditingId(null)
      setShowForm(false)
      setMessage(
        isEditing
          ? 'Customer updated successfully!'
          : 'Customer added successfully!'
      )

      fetchCustomers()
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  // EDIT CUSTOMER
  const handleEdit = (customer) => {
    setFormData({
      name: customer.name || '',
      email: customer.email || '',
      phone: customer.phone || '',
      address: customer.address || ''
    })

    setEditingId(customer.id)
    setShowForm(true)
    setMessage('')
  }

  // CANCEL CUSTOMER FORM
  const handleCancel = () => {
    setFormData(emptyForm)
    setEditingId(null)
    setShowForm(false)
    setMessage('')
  }

  // DELETE CUSTOMER
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) {
      return
    }

    setMessage('')

    try {
      const response = await fetchWithSession(`${API}/customers/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Could not delete customer')

      setMessage('Customer deleted successfully!')
      fetchCustomers()
    } catch (err) {
      setMessage(err.message)
    }
  }

  // ADD / UPDATE PRODUCT
  const handleProductSubmit = async (e) => {
    e.preventDefault()
setProductMessage('')

if (!productForm.name.trim()) {
  setProductMessage('Please enter product name')
  return
}

if (!productForm.category.trim()) {
  setProductMessage('Please enter product category')
  return
}

if (productForm.price === '' || !Number.isFinite(Number(productForm.price)) || Number(productForm.price) <= 0) {
  setProductMessage('Please enter a valid price greater than 0')
  return
}

if (productForm.quantity === '' || !Number.isInteger(Number(productForm.quantity)) || Number(productForm.quantity) < 0) {
  setProductMessage('Please enter a valid quantity (0 or more)')
  return
}

setProductSaving(true)
    const isEditing = editingProductId !== null

    try {
      const response = await fetchWithSession(
        isEditing
          ? `${API}/products/${editingProductId}`
          : `${API}/products`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...productForm,
            price: Number(productForm.price),
            quantity: Number(productForm.quantity)
          })
        }
      )

      if (!response.ok) throw new Error('Product could not be saved')

      setProductForm(emptyProductForm)
      setEditingProductId(null)
      setShowProductForm(false)

      setProductMessage(
        isEditing
          ? 'Product updated successfully!'
          : 'Product added successfully!'
      )

      fetchProducts()
    } catch (err) {
      setProductMessage(err.message)
    } finally {
      setProductSaving(false)
    }
  }

  // EDIT PRODUCT
  const handleProductEdit = (product) => {
    setProductForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price ?? '',
      quantity: product.quantity ?? '',
      category: product.category || ''
    })

    setEditingProductId(product.id)
    setShowProductForm(true)
    setProductMessage('')
  }

  // DELETE PRODUCT
  const handleProductDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    setProductMessage('')

    try {
      const response = await fetchWithSession(`${API}/products/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Could not delete product')

      setProductMessage('Product deleted successfully!')
      fetchProducts()
    } catch (err) {
      setProductMessage(err.message)
    }
  }

  // CANCEL PRODUCT FORM
  const handleProductCancel = () => {
    setProductForm(emptyProductForm)
    setEditingProductId(null)
    setShowProductForm(false)
    setProductMessage('')
  }
  // UPDATE INVENTORY STOCK
const handleStockValueChange = (id, value) => {
  setStockValues(previous => ({
    ...previous,
    [id]: value
  }))
}

const handleStockUpdate = async (product) => {
  const value = stockValues[product.id] ?? product.quantity
  const quantity = Number(value)

  if (value === '' || !Number.isInteger(quantity) || quantity < 0) {
    setInventoryMessage('Please enter a valid stock quantity')
    return
  }

  setStockSavingId(product.id)
  setInventoryMessage('')

  try {
    const response = await fetchWithSession(`${API}/products/${product.id}/stock`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity })
    })

    if (!response.ok) {
      throw new Error('Stock could not be updated')
    }

    setInventoryMessage('Stock updated successfully!')

    await fetchProducts()

    setStockValues(previous => {
      const next = { ...previous }
      delete next[product.id]
      return next
    })

  } catch (err) {
    setInventoryMessage(err.message)
  } finally {
    setStockSavingId(null)
  }
}
// EXPORT ORDERS TO CSV
const exportOrdersCSV = () => {
  if (orders.length === 0) {
    alert('No orders available to export')
    return
  }

  const headers = [
    'Order ID',
    'Customer',
    'Order Date',
    'Status',
    'Total Amount'
  ]

  const rows = orders.map(order => [
    order.id,
    order.customerName,
    new Date(order.orderDate).toLocaleDateString('en-IN'),
    order.status,
    order.totalAmount
  ])

  const csvContent = [headers, ...rows]
    .map(row =>
      row.map(value =>
        `"${String(value ?? '').replace(/"/g, '""')}"`
      ).join(',')
    )
    .join('\n')

  const blob = new Blob(
    ['\uFEFF' + csvContent],
    { type: 'text/csv;charset=utf-8;' }
  )

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = 'B2B_Order_Report.csv'
  link.click()

  URL.revokeObjectURL(url)
}
  // ORDER FORM CHANGE
  const handleOrderCustomerChange = (e) => {
    setOrderForm({
      ...orderForm,
      customerId: e.target.value
    })
  }

  // CHANGE PRODUCT IN ORDER
  const handleOrderItemChange = (index, field, value) => {
    const updatedItems = [...orderForm.items]

    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    }

    setOrderForm({
      ...orderForm,
      items: updatedItems
    })
  }

  // ADD PRODUCT ROW
  const addOrderItem = () => {
    setOrderForm({
      ...orderForm,
      items: [
        ...orderForm.items,
        { productId: '', quantity: 1 }
      ]
    })
  }

  // REMOVE PRODUCT ROW
  const removeOrderItem = (index) => {
    const updatedItems = orderForm.items.filter(
      (_, itemIndex) => itemIndex !== index
    )

    setOrderForm({
      ...orderForm,
      items: updatedItems
    })
  }

  // CALCULATE ORDER TOTAL
  const orderTotal = orderForm.items.reduce((total, item) => {
    const product = products.find(
      p => String(p.id) === String(item.productId)
    )

    return total + (
      Number(product?.price || 0) * Number(item.quantity || 0)
    )
  }, 0)

  // CREATE ORDER
  const handleOrderSubmit = async (e) => {
    e.preventDefault()
    setOrderSaving(true)
    setOrderMessage('')

    if (!orderForm.customerId) {
      setOrderMessage('Please select a customer')
      setOrderSaving(false)
      return
    }

    if (
      orderForm.items.length === 0 ||
      orderForm.items.some(
        item =>
          !item.productId ||
          Number(item.quantity) <= 0 ||
          !Number.isInteger(Number(item.quantity))
      )
    ) {
      setOrderMessage('Please select products and valid quantities')
      setOrderSaving(false)
      return
    }


    const requestData = {
      customerId: Number(orderForm.customerId),
      items: orderForm.items.map(item => ({
        productId: Number(item.productId),
        quantity: Number(item.quantity)
      }))
    }

    try {
      const response = await fetchWithSession(`${API}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData)
      })

      if (!response.ok) {
        const errorData = await response.text()
        throw new Error(errorData || 'Order could not be created')
      }

      setOrderMessage('Order created successfully!')

      setOrderForm({
        customerId: '',
        items: [{ productId: '', quantity: 1 }]
      })

      setShowOrderForm(false)
      fetchOrders()
      fetchProducts()
    } catch (err) {
      setOrderMessage(err.message)
    } finally {
      setOrderSaving(false)
    }
  }
  // EDIT ORDER
const handleEditOrder = (order) => {
  if (order.status === 'CANCELLED') {
    setOrderMessage('Cancelled orders cannot be edited')
    return
  }

  setEditingOrderId(order.id)

  setOrderForm({
    customerId: customers.find(
      customer => customer.name === order.customerName
    )?.id || '',
    items: order.items.map(item => ({
      productId: String(item.productId),
      quantity: item.quantity
    }))
  })

  setShowOrderForm(true)
  setOrderMessage('')
}
const handleViewOrder = (order) => {
  setSelectedOrder(order)
}

  // CANCEL ORDER FORM
  const handleOrderCancel = () => {
  setOrderForm({
    customerId: '',
    items: [{ productId: '', quantity: 1 }]
  })

  setEditingOrderId(null)
  setShowOrderForm(false)
  setOrderMessage('')
}

  // UPDATE ORDER STATUS
  const handleOrderStatus = async (id, status) => {
    try {
      const response = await fetchWithSession(`${API}/orders/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })

      if (!response.ok) throw new Error('Status could not be updated')

      setOrderMessage('Order status updated successfully!')
      fetchOrders()
    } catch (err) {
      setOrderMessage(err.message)
    }
  }

  // DELETE ORDER
  const handleOrderDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) {
      return
    }

    try {
      const response = await fetchWithSession(`${API}/orders/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Order could not be deleted')

      setOrderMessage('Order deleted successfully!')
      fetchOrders()
      fetchProducts()
    } catch (err) {
      setOrderMessage(err.message)
    }
  }
const totalRevenue = orders
  .filter(order => order.status !== 'CANCELLED')
  .reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0
  )

  if (authLoading) {
    return <div className="login-loading">Checking session...</div>
  }

  if (!user) {
    return (
      <div className="login-page">
        <form className="login-card" onSubmit={handleLogin}>
          <h1>Order<span>Flow</span></h1>
          <p>Sign in to your account</p>

          {loginError && (
            <div className="login-error">{loginError}</div>
          )}

          <label>Username</label>
          <input
            type="text"
            value={loginUsername}
            onChange={e => setLoginUsername(e.target.value)}
            placeholder="Enter username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={loginPassword}
            onChange={e => setLoginPassword(e.target.value)}
            placeholder="Enter password"
            required
          />

          <button type="submit" disabled={loginLoading}>
            {loginLoading ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
    )
  }



return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>Order<span>Flow</span></h2>
        <p className="menu-title">MAIN MENU</p>

        <nav>
  <a className="active" href="#dashboard">▦ Dashboard</a>
  <a href="#orders">📦 Orders</a>
  <a href="#customers">👥 Customers</a>
  <a href="#products">🛍 Products</a>
  <a href="#inventory">📊 Inventory</a>
  <a href="#reports">📈 Reports</a>

  {user.role === 'ADMIN' && (
    <a href="#audit-logs">📋 Audit Logs</a>
  )}
</nav>

        <div className="sidebar-bottom">
  <p>⚙ Settings</p>
  <p>❓ Help & Support</p>

  <div className="user-profile">
    <strong>{user.username}</strong>
    <small>{user.role}</small>
  </div>

  <button
    type="button"
    className="logout-btn"
    onClick={handleLogout}
  >
    Logout
  </button>
</div>
      </aside>

      <main className="main" id="dashboard">

        {/* HEADER */}
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's your business overview.</p>
          </div>

          <div className="profile">
            <span>🔔</span>
            <span className="avatar">A</span>
            <div>
              <strong>Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        {/* DASHBOARD STATS */}
        <section className="stats">
          <div className="stat-card">
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
            <small>From MySQL database</small>
          </div>

          <div className="stat-card">
            <p>Total Customers</p>
            <h2>{customers.length}</h2>
            <small>From MySQL database</small>
          </div>

          <div className="stat-card">
            <p>Total Products</p>
            <h2>{products.length}</h2>
            <small>From MySQL database</small>
          </div>

          <div className="stat-card">
            <p>Total Revenue</p>
            <h2>₹{totalRevenue.toLocaleString('en-IN')}</h2>
            <small>Based on recorded orders</small>
          </div>
          <div className="stat-card">
  <p>Pending Orders</p>
  <h2>{orders.filter(order => order.status === 'PENDING').length}</h2>
  <small>Orders awaiting processing</small>
</div>

<div className="stat-card">
  <p>Low Stock Products</p>
  <h2>
    {products.filter(product =>
      Number(product.quantity) > 0 &&
      Number(product.quantity) <= 10
    ).length}
  </h2>
  <small>Products needing restock</small>
</div>
        </section>

        {/* CUSTOMER SECTION */}
        <section className="content-card" id="customers">
          <div className="card-heading">
            <div>
              <h3>Customers</h3>
              <p>Customer records from MySQL database</p>
            </div>

            <button onClick={() => {
              if (showForm) {
                handleCancel()
              } else {
                setMessage('')
                setFormData(emptyForm)
                setEditingId(null)
                setShowForm(true)
              }
            }}>
              {showForm ? 'Cancel' : '+ Add Customer'}
            </button>
          </div>

          {message && <p className="customer-message">{message}</p>}

          {showForm && (
            <form className="customer-form" onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Customer Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <input
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <button type="submit" disabled={saving}>
                {saving
                  ? 'Saving...'
                  : editingId !== null
                    ? 'Update Customer'
                    : 'Save Customer'}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </form>
          )}
          <input
  type="text"
  placeholder="Search by name, email or phone..."
  value={customerSearch}
  onChange={(e) => setCustomerSearch(e.target.value)}
  style={{ marginBottom: '15px', width: '100%', maxWidth: '350px' }}
/>

          <div className="table-wrap">
            {loading ? (
              <p>Loading customers...</p>
            ) : error ? (
              <p>{error}</p>
            ) : customers.length === 0 ? (
              <p>No customers found. Add customers to your database.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {customers
  .filter(customer =>
    (customer.name || '').toLowerCase().includes(customerSearch.toLowerCase()) ||
    (customer.email || '').toLowerCase().includes(customerSearch.toLowerCase()) ||
    String(customer.phone || '').includes(customerSearch)
  )
  .map(customer => (
                    <tr key={customer.id}>
                      <td>{customer.id}</td>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.phone}</td>
                      <td>{customer.address}</td>
                      <td>
  {user.role === 'ADMIN' && (
    <>
      <button
        className="edit-btn"
        onClick={() => handleEdit(customer)}
      >
        Edit
      </button>

      <button
        className="delete-btn"
        onClick={() => handleDelete(customer.id)}
      >
        Delete
      </button>
    </>
  )}

  {user.role !== 'ADMIN' && (
    <span>View Only</span>
  )}
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* PRODUCT SECTION */}
        <section className="content-card" id="products">
          <div className="card-heading">
            <div>
              <h3>Products</h3>
              <p>Product records from MySQL database</p>
            </div>

            {user.role === 'ADMIN' && (
  <button onClick={() => {
    if (showProductForm) {
      handleProductCancel()
    } else {
      setProductForm(emptyProductForm)
      setEditingProductId(null)
      setProductMessage('')
      setShowProductForm(true)
    }
  }}>
    {showProductForm ? 'Cancel' : '+ Add Product'}
  </button>
)}
          </div>

          {productMessage && (
            <p className="customer-message">{productMessage}</p>
          )}

          {showProductForm && (
            <form className="customer-form" onSubmit={handleProductSubmit}>
              <input
                name="name"
                placeholder="Product Name"
                value={productForm.name}
                onChange={handleProductChange}
                required
              />

              <input
                name="description"
                placeholder="Product Description"
                value={productForm.description}
                onChange={handleProductChange}
                required
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                min="0"
                step="0.01"
                value={productForm.price}
                onChange={handleProductChange}
                required
              />

              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                min="0"
                value={productForm.quantity}
                onChange={handleProductChange}
                required
              />

              <input
                name="category"
                placeholder="Category"
                value={productForm.category}
                onChange={handleProductChange}
                required
              />

              <button type="submit" disabled={productSaving}>
                {productSaving
                  ? 'Saving...'
                  : editingProductId !== null
                    ? 'Update Product'
                    : 'Save Product'}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={handleProductCancel}
              >
                Cancel
              </button>
            </form>
          )}
          <input
  type="text"
  placeholder="Search by product name, category or description..."
  value={productSearch}
  onChange={(e) => setProductSearch(e.target.value)}
  style={{ marginBottom: '15px', width: '100%', maxWidth: '400px' }}
/>

          <div className="table-wrap">
            {productLoading ? (
              <p>Loading products...</p>
            ) : productError ? (
              <p>{productError}</p>
            ) : products.length === 0 ? (
              <p>No products found. Add your first product.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Category</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {products
  .filter(product =>
    (product.name || '').toLowerCase().includes(productSearch.toLowerCase()) ||
    (product.category || '').toLowerCase().includes(productSearch.toLowerCase()) ||
    (product.description || '').toLowerCase().includes(productSearch.toLowerCase())
  )
  .map(product => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.name}</td>
                      <td>{product.description}</td>
                      <td>₹{product.price}</td>
                      <td>{product.quantity}</td>
                      <td>{product.category}</td>
                     <td>
  {user.role === 'ADMIN' && (
    <>
      <button
        className="edit-btn"
        onClick={() => handleProductEdit(product)}
      >
        Edit
      </button>

     {user.role === 'ADMIN' && (
  <button
    className="delete-btn"
    onClick={() => handleOrderDelete(order.id)}
  >
    Delete
  </button>
)}
    </>
  )}

  {user.role !== 'ADMIN' && (
    <span>View Only</span>
  )}
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
        {/* RECENT ORDERS */}
<section className="content-card">
  <div className="card-heading">
    <div>
      <h3>Recent Orders</h3>
      <p>Latest 5 customer orders</p>
    </div>
  </div>

  <div className="table-wrap">
    {orders.length === 0 ? (
      <p>No orders available.</p>
    ) : (
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Total Amount</th>
          </tr>
        </thead>
        <tbody>
          {[...orders]
            .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
            .slice(0, 5)
            .map(order => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customerName}</td>
                <td>{order.status}</td>
                <td>₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}</td>
              </tr>
            ))}
        </tbody>
      </table>
    )}
  </div>
</section>

        {/* ORDER MANAGEMENT */}
        <section className="content-card" id="orders">
          <div className="card-heading">
            <div>
              <h3>Order Management</h3>
              <input
  type="text"
  placeholder="Search orders by customer or status..."
  value={orderSearch}
  onChange={(e) => setOrderSearch(e.target.value)}
  style={{ marginTop: '10px', width: '100%', maxWidth: '350px' }}
/>
              <p>Create and manage customer orders</p>
            </div>

            <button onClick={() => {
              if (showOrderForm) {
                handleOrderCancel()
              } else {
                setOrderMessage('')
                setShowOrderForm(true)
              }
            }}>
              {showOrderForm ? 'Cancel' : '+ Create Order'}
            </button>
          </div>

          {orderMessage && (
            <p className="customer-message">{orderMessage}</p>
          )}

          {/* CREATE ORDER FORM */}
          {showOrderForm && (
            <form className="customer-form" onSubmit={handleOrderSubmit}>

              <h3>Select Customer</h3>

              <select
                value={orderForm.customerId}
                onChange={handleOrderCustomerChange}
                required
              >
                <option value="">Select Customer</option>

                {customers.map(customer => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                  </option>
                ))}
              </select>

              <h3>Select Products</h3>

              {orderForm.items.map((item, index) => (
                <div key={index} className="order-product-row">

                  <select
                    value={item.productId}
                    onChange={e =>
                      handleOrderItemChange(
                        index,
                        'productId',
                        e.target.value
                      )
                    }
                    required
                  >
                    <option value="">Select Product</option>

                    {products.map(product => (
                      <option key={product.id} value={product.id}>
                        {product.name} - ₹{product.price}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="Quantity"
                    value={item.quantity}
                    onChange={e =>
                      handleOrderItemChange(
                        index,
                        'quantity',
                        e.target.value
                      )
                    }
                    required
                  />

                  {orderForm.items.length > 1 && (
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => removeOrderItem(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                className="edit-btn"
                onClick={addOrderItem}
              >
                + Add Another Product
              </button>

              <h3>
                Estimated Total: ₹{orderTotal.toLocaleString('en-IN')}
              </h3>
<button type="submit" disabled={orderSaving}>
  {orderSaving
    ? (editingOrderId ? 'Updating Order...' : 'Creating Order...')
    : (editingOrderId ? 'Update Order' : 'Create Order')}
</button>
              <button
                type="button"
                className="cancel-btn"
                onClick={handleOrderCancel}
              >
                Cancel
              </button>
            </form>
          )}

          {/* ORDERS TABLE */}
          <div className="table-wrap">
            {orderLoading ? (
              <p>Loading orders...</p>
            ) : orderError ? (
              <p>{orderError}</p>
            ) : orders.length === 0 ? (
              <p>No orders found. Create your first order.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Products</th>
                    <th>Total Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {orders
  .filter(order =>
    String(order.id).includes(orderSearch) ||
    (order.customerName || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
    (order.status || '').toLowerCase().includes(orderSearch.toLowerCase())
  )
  .map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>

                      <td>{order.customerName}</td>

                      <td>
                        {order.items?.map((item, index) => (
                          <div key={index}>
                            {item.productName} × {item.quantity}
                          </div>
                        ))}
                      </td>

                      <td>
                        ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
                      </td>

                      <td>
                        {order.orderDate
                          ? new Date(order.orderDate).toLocaleDateString('en-IN')
                          : '-'}
                      </td>

                      <td>
                        <select
                          value={order.status}
                          onChange={e =>
                            handleOrderStatus(order.id, e.target.value)
                          }
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="PROCESSING">PROCESSING</option>
                          <option value="COMPLETED">COMPLETED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>

                      <td>

                        <button
                          className="edit-btn"
                          onClick={() => handleViewOrder(order)}
                        >
                          View
                        </button>

<button
  className="edit-btn"
  onClick={() => handleEditOrder(order)}
  disabled={order.status === 'CANCELLED'}
>
  Edit
</button>

<button
  className="delete-btn"
  onClick={() => handleOrderDelete(order.id)}
>
  Delete
</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
        {selectedOrder && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Order Details</h2>

      <p><strong>Order ID:</strong> #{selectedOrder.id}</p>
      <p><strong>Customer:</strong> {selectedOrder.customerName}</p>
      <p><strong>Status:</strong> {selectedOrder.status}</p>
      <p><strong>Total Amount:</strong> ₹{Number(selectedOrder.totalAmount || 0).toLocaleString('en-IN')}</p>

      <h3>Products</h3>

      {selectedOrder.items?.map((item, index) => (
        <p key={index}>
          {item.productName} × {item.quantity}
        </p>
      ))}

      <button onClick={() => setSelectedOrder(null)}>
        Close
      </button>
    </div>
  </div>
)}
                {/* INVENTORY MANAGEMENT */}
        <section className="content-card" id="inventory">

          <div className="card-heading">
            <div>
              <h3>Inventory Management</h3>
              <p>Manage and monitor product stock</p>
            </div>

            <button
  type="button"
  style={{
    position: 'relative',
    zIndex: 10,
    pointerEvents: 'auto',
    cursor: 'pointer'
  }}
  onClick={() => {
    console.log('Refresh clicked')
    fetchProducts()
  }}
>
  Refresh Stock
</button>
          </div>

          {inventoryMessage && (
            <p className="customer-message">{inventoryMessage}</p>
          )}

          <div className="stats">

            <div className="stat-card">
              <p>Total Products</p>
              <h2>{products.length}</h2>
            </div>

            <div className="stat-card">
              <p>Total Stock</p>
              <h2>
                {products.reduce(
                  (total, product) =>
                    total + Number(product.quantity || 0),
                  0
                )}
              </h2>
            </div>

            <div className="stat-card">
              <p>Low Stock Products</p>
              <h2>
                {products.filter(
                  product =>
                    Number(product.quantity) > 0 &&
                    Number(product.quantity) <= 10
                ).length}
              </h2>
            </div>

          </div>

          <div className="table-wrap">

            {products.length === 0 ? (
              <p>No products available.</p>
            ) : (

              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Available Stock</th>
                    <th>Status</th>
                    <th>New Quantity</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map(product => {
                    const quantity = Number(product.quantity || 0)

                    const status =
                      quantity === 0
                        ? 'Out of Stock'
                        : quantity <= 10
                          ? 'Low Stock'
                          : 'In Stock'

                    return (
                      <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.category}</td>
                        <td>{quantity}</td>
                        <td>{status}</td>

                        <td>
                          <input
                            type="number"
                            min="0"
                            step="1"
                            value={stockValues[product.id] ?? quantity}
                            onChange={e =>
                              handleStockValueChange(
                                product.id,
                                e.target.value
                              )
                            }
                          />
                        </td>

                        <td>
                          <button
                            className="edit-btn"
                            onClick={() => handleStockUpdate(product)}
                            disabled={stockSavingId === product.id}
                          >
                            {stockSavingId === product.id
                              ? 'Updating...'
                              : 'Update Stock'}
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>

            )}

          </div>

        </section>
        {/* REPORTS MANAGEMENT */}
<section className="content-card" id="reports">

  <div className="card-heading">
    <div>
      <h3>Reports & Analytics</h3>
      <button
  type="button"
  onClick={exportOrdersCSV}
>
  Export Orders CSV
</button>
      <p>Business performance overview</p>
    </div>

    <button
      type="button"
      onClick={() => {
        fetchOrders()
        fetchProducts()
      }}
    >
      Refresh Reports
    </button>
  </div>

  <div className="stats">

    <div className="stat-card">
      <p>Total Orders</p>
      <h2>{orders.length}</h2>
    </div>

    <div className="stat-card">
      <p>Total Order Value</p>
      <h2>
       ₹{orders
  .filter(order => order.status !== 'CANCELLED')
  .reduce(
    (total, order) =>
      total + Number(order.totalAmount || 0),
    0
  )
  .toLocaleString('en-IN')}
      </h2>
    </div>

    <div className="stat-card">
      <p>Pending Orders</p>
      <h2>
        {orders.filter(
          order => order.status === 'PENDING'
        ).length}
      </h2>
    </div>

    <div className="stat-card">
      <p>Cancelled Orders</p>
      <h2>
        {orders.filter(
          order => order.status === 'CANCELLED'
        ).length}
      </h2>
    </div>

  </div>
  {/* DATE WISE SALES FILTER */}
<div className="table-wrap">
  <h3>Date-wise Sales Report</h3>

  <div style={{
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
    marginBottom: '20px'
  }}>
    <div>
      <label>Start Date</label>
    <input
  type="date"
  value={reportStartDate}
  onChange={e => setReportStartDate(e.target.value)}
/>
    </div>

    <div>
      <label>End Date</label>
    <input
  type="date"
  value={reportEndDate}
  onChange={e => setReportEndDate(e.target.value)}
/>
    </div>
  </div>

 <button
  type="button"
  onClick={() => {
    if (
      !reportStartDate ||
      !reportEndDate ||
      reportStartDate > reportEndDate
    ) {
      alert('Please select valid dates')
      return
    }

    const filtered = orders.filter(order => {
      const orderDate = new Date(order.orderDate)
        .toISOString()
        .split('T')[0]

      return (
        order.status !== 'CANCELLED' &&
        orderDate >= reportStartDate &&
        orderDate <= reportEndDate
      )
    })

    setDateReport({
      totalOrders: filtered.length,
      totalRevenue: filtered.reduce(
        (sum, order) => sum + Number(order.totalAmount || 0),
        0
      ),
      orders: filtered
    })
  }}
>
  Generate Report
</button>
{dateReport && (
  <div className="stats" style={{ marginTop: '20px' }}>

    <div className="stat-card">
      <p>Selected Period Orders</p>
      <h2>{dateReport.totalOrders}</h2>
    </div>

    <div className="stat-card">
      <p>Selected Period Revenue</p>
      <h2>
        ₹{dateReport.totalRevenue.toLocaleString('en-IN')}
      </h2>
    </div>

  </div>
)}
</div>
  {/* MONTHLY SALES REPORT */}
<div className="table-wrap">
  <h3>Monthly Sales Report</h3>

  <table>
    <thead>
      <tr>
        <th>Month</th>
        <th>Total Orders</th>
        <th>Total Revenue</th>
      </tr>
    </thead>

    <tbody>
      {Array.from({ length: 12 }, (_, index) => {
        const month = index
        const year = new Date().getFullYear()

        const monthlyOrders = orders.filter(order => {
          if (order.status === 'CANCELLED') return false

          const date = new Date(order.orderDate)

          return (
            date.getMonth() === month &&
            date.getFullYear() === year
          )
        })

        const revenue = monthlyOrders.reduce(
          (sum, order) => sum + Number(order.totalAmount || 0),
          0
        )

        return (
          <tr key={month}>
            <td>
              {new Date(year, month).toLocaleString('en-IN', {
                month: 'long'
              })}
            </td>
            <td>{monthlyOrders.length}</td>
            <td>₹{revenue.toLocaleString('en-IN')}</td>
          </tr>
        )
      })}
    </tbody>
  </table>
</div>
{/* MONTHLY REVENUE CHART */}
<div className="content-card">
  <h3>Monthly Revenue Overview</h3>

  <div style={{
    display: 'flex',
    alignItems: 'flex-end',
    gap: '12px',
    height: '220px',
    padding: '20px 10px',
    borderBottom: '1px solid #ddd'
  }}>
    {Array.from({ length: 12 }, (_, index) => {
      const year = new Date().getFullYear()

      const revenue = orders
        .filter(order => {
          if (order.status === 'CANCELLED') return false
          const date = new Date(order.orderDate)
          return date.getMonth() === index &&
                 date.getFullYear() === year
        })
        .reduce(
          (sum, order) => sum + Number(order.totalAmount || 0),
          0
        )

      const maxRevenue = Math.max(
        1,
        ...Array.from({ length: 12 }, (_, i) =>
          orders
            .filter(order => {
              if (order.status === 'CANCELLED') return false
              const date = new Date(order.orderDate)
              return date.getMonth() === i &&
                     date.getFullYear() === year
            })
            .reduce(
              (sum, order) => sum + Number(order.totalAmount || 0),
              0
            )
        )
      )

      const height = (revenue / maxRevenue) * 160

      return (
        <div
          key={index}
          style={{
            flex: 1,
            textAlign: 'center',
            minWidth: 0
          }}
        >
          <div
            title={`₹${revenue.toLocaleString('en-IN')}`}
            style={{
              height: `${height}px`,
              background: '#3b82f6',
              borderRadius: '5px 5px 0 0',
              minHeight: revenue > 0 ? '5px' : '0'
            }}
          />

          <small>
            {new Date(year, index).toLocaleString('en-IN', {
              month: 'short'
            })}
          </small>
        </div>
      )
    })}
  </div>
</div>
  {/* TOP SELLING PRODUCTS */}
<div className="table-wrap">
  <h3>Top Selling Products</h3>

  <table>
    <thead>
      <tr>
        <th>Product Name</th>
        <th>Quantity Sold</th>
        <th>Total Sales</th>
      </tr>
    </thead>

    <tbody>
      {products.map(product => {
        const soldItems = orders
          .filter(order => order.status !== 'CANCELLED')
          .flatMap(order => order.items || [])
          .filter(item => Number(item.productId) === Number(product.id))

        const quantitySold = soldItems.reduce(
          (sum, item) => sum + Number(item.quantity || 0), 0
        )

        const totalSales = soldItems.reduce(
          (sum, item) => sum + Number(item.lineTotal || 0), 0
        )

        return (
          <tr key={product.id}>
            <td>{product.name}</td>
            <td>{quantitySold}</td>
            <td>₹{totalSales.toLocaleString('en-IN')}</td>
          </tr>
        )
      })}
    </tbody>
  </table>
</div>

  <div className="table-wrap">
    <h3>Order Report</h3>

    <table>
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Customer</th>
          <th>Order Date</th>
          <th>Status</th>
          <th>Total Amount</th>
        </tr>
      </thead>

      <tbody>
        {orders.length === 0 ? (
          <tr>
            <td colSpan="5">No orders available.</td>
          </tr>
        ) : (
          orders.map(order => (
            <tr key={order.id}>
              <td>#{order.id}</td>
              <td>{order.customerName}</td>
              <td>
                {new Date(order.orderDate).toLocaleDateString('en-IN')}
              </td>
              <td>{order.status}</td>
              <td>
                ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>

</section>
      {/* AUDIT LOGS MANAGEMENT */}
      {user?.role === 'ADMIN' && (
        <section className="content-card" id="audit-logs">
          <div className="card-heading">
            <h2>Audit Logs</h2>
            <button onClick={fetchAuditLogs}>
              Refresh Logs
            </button>
          </div>

          {auditLogLoading ? (
            <p>Loading audit logs...</p>
          ) : auditLogs.length === 0 ? (
            <p>No audit logs available.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Username</th>
                    <th>Action</th>
                    <th>Entity Type</th>
                    <th>Entity ID</th>
                    <th>Details</th>
                  </tr>
                </thead>

                <tbody>
                  {auditLogs.map(log => (
                    <tr key={log.id}>
                      <td>
                        {log.timestamp
                          ? new Date(log.timestamp).toLocaleString('en-IN')
                          : '-'}
                      </td>
                      <td>{log.username}</td>
                      <td>{log.action}</td>
                      <td>{log.entityType}</td>
                      <td>{log.entityId ?? '-'}</td>
                      <td>{log.details || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}


      </main>
    </div>
  )
}

export default App
