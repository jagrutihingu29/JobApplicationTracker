
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/applications'

function App() {
  const [applications, setApplications] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(true)

  const [form, setForm] = useState({
    company: '',
    role: '',
    date: '',
    status: 'Applied'
  })

  // Fetch applications from MongoDB
  useEffect(() => {
    fetchApplications()
  }, [])

  async function fetchApplications() {
    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Failed to fetch applications')
      }

      const data = await response.json()
      setApplications(data)
    } catch (error) {
      alert('Unable to connect to backend. Please check the server.')
    } finally {
      setLoading(false)
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function openAddForm() {
    setEditId(null)
    setForm({
      company: '',
      role: '',
      date: '',
      status: 'Applied'
    })
    setShowForm(true)
  }

  function editApplication(app) {
    setEditId(app._id)
    setForm({
      company: app.company,
      role: app.role,
      date: app.date,
      status: app.status
    })
    setShowForm(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const company = form.company.trim()
    const role = form.role.trim()
    const today = new Date().toISOString().split('T')[0]

    if (!company || !role || !form.date) {
      alert('Please fill all required fields.')
      return
    }

    if (form.date > today) {
      alert('Application date cannot be in the future.')
      return
    }

    const applicationData = {
      company,
      role,
      date: form.date,
      status: form.status
    }

    try {
      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL

      const response = await fetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(applicationData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save application')
      }

      if (editId) {
        setApplications(prev =>
          prev.map(app => app._id === editId ? result : app)
        )
        alert('Application Updated Successfully!')
      } else {
        setApplications(prev => [...prev, result])
        alert('Application Added Successfully!')
      }

      setForm({
        company: '',
        role: '',
        date: '',
        status: 'Applied'
      })

      setEditId(null)
      setShowForm(false)
    } catch (error) {
      alert(error.message)
    }
  }

  async function deleteApplication(id) {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete application')
      }

      setApplications(prev =>
        prev.filter(app => app._id !== id)
      )

      alert('Application Deleted Successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>JobTracker</h2>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#applications">Applications</a>

          <button onClick={openAddForm}>
            Add Application
          </button>
        </nav>
      </aside>

      <main className="main-content" id="dashboard">

        <header>
          <h1>Job Application Tracker</h1>
          <p>Manage your job applications in one place.</p>
        </header>

        <section className="cards">

          <div className="card">
            <h3>Total Applications</h3>
            <h2>{applications.length}</h2>
          </div>

          <div className="card">
            <h3>Applied</h3>
            <h2>
              {applications.filter(a => a.status === 'Applied').length}
            </h2>
          </div>

          <div className="card">
            <h3>Interviews</h3>
            <h2>
              {applications.filter(a => a.status === 'Interview').length}
            </h2>
          </div>

          <div className="card">
            <h3>Selected</h3>
            <h2>
              {applications.filter(a => a.status === 'Selected').length}
            </h2>
          </div>

        </section>

        {showForm && (
          <section className="form-section">

            <h2>{editId ? 'Edit Application' : 'Add New Application'}</h2>

            <form onSubmit={handleSubmit}>

              <label>Company Name</label>
              <input
                type="text"
                name="company"
                placeholder="Enter company name"
                value={form.company}
                onChange={handleChange}
                required
              />

              <label>Job Role</label>
              <input
                type="text"
                name="role"
                placeholder="Enter job role"
                value={form.role}
                onChange={handleChange}
                required
              />

              <label>Application Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                max={new Date().toISOString().split('T')[0]}
                required
              />

              <label>Application Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

              <button type="submit">
                {editId ? 'Update Application' : 'Save Application'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditId(null)
                }}
              >
                Cancel
              </button>

            </form>

          </section>
        )}

        <section className="applications" id="applications">

          <h2>Recent Applications</h2>

          {loading ? (
            <p>Loading applications...</p>
          ) : applications.length === 0 ? (
            <p>No applications found. Add your first application!</p>
          ) : (

            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {applications.map(app => (
                  <tr key={app._id}>
                    <td>{app.company}</td>
                    <td>{app.role}</td>
                    <td>{app.date}</td>
                    <td>{app.status}</td>

                    <td>
                      <button onClick={() => editApplication(app)}>
                        Edit
                      </button>

                      <button onClick={() => deleteApplication(app._id)}>
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </section>

      </main>

    </div>
  )
}

export default App
