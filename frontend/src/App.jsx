import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('applications')
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        company: 'Google',
        role: 'Software Developer',
        date: '2026-12-20',
        status: 'Applied'
      },
      {
        id: 2,
        company: 'Infosys',
        role: 'Web Developer',
        date: '2026-12-19',
        status: 'Interview'
      },
      {
        id: 3,
        company: 'Wipro',
        role: 'Software Intern',
        date: '2026-12-18',
        status: 'Selected'
      }
    ]
  })

  const [showForm, setShowForm] = useState(false)

  const [form, setForm] = useState({
    company: '',
    role: '',
    date: '',
    status: 'Applied'
  })

  useEffect(() => {
    localStorage.setItem(
      'applications',
      JSON.stringify(applications)
    )
  }, [applications])

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newApplication = {
      id: Date.now(),
      ...form
    }

    setApplications([...applications, newApplication])

    setForm({
      company: '',
      role: '',
      date: '',
      status: 'Applied'
    })

    setShowForm(false)

    alert('Application Added Successfully!')
  }

  function deleteApplication(id) {
    setApplications(
      applications.filter(app => app.id !== id)
    )
  }

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>JobTracker</h2>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#applications">Applications</a>

          <button onClick={() => setShowForm(true)}>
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

            <h2>Add New Application</h2>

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
                Save Application
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

            </form>

          </section>

        )}

        <section className="applications" id="applications">

          <h2>Recent Applications</h2>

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
                <tr key={app.id}>
                  <td>{app.company}</td>
                  <td>{app.role}</td>
                  <td>{app.date}</td>
                  <td>{app.status}</td>

                  <td>
                    <button
                      onClick={() => deleteApplication(app.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </section>

      </main>

    </div>
  )
}

export default App