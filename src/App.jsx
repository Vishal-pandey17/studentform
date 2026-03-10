import { useState } from 'react'
import './App.css'

const INITIAL_FORM = {
  name: '',
  username: '',
  college: '',
  email: '',
  password: '',
  address: '',
}

const INITIAL_ERRORS = {
  name: '',
  username: '',
  college: '',
  email: '',
  password: '',
  address: '',
}

function validate(form) {
  const errors = { ...INITIAL_ERRORS }

  if (!form.name.trim()) {
    errors.name = 'Name is required'
  }

  if (form.username && form.username !== form.username.toLowerCase()) {
    errors.username = 'Username must be lowercase only'
  }

  if (!form.college.trim()) {
    errors.college = 'College is required'
  }

  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address'
  }

  if (form.password && form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters'
  }

  if (!form.address.trim()) {
    errors.address = 'Address is required'
  }

  return errors
}

export default function App() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    const updated = { ...form, [name]: value }
    setForm(updated)
    if (submitted) {
      setErrors(validate(updated))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    const validationErrors = validate(form)
    setErrors(validationErrors)

    const hasErrors = Object.values(validationErrors).some((msg) => msg !== '')
    if (!hasErrors) {
      alert('Registration successful!')
      setForm(INITIAL_FORM)
      setErrors(INITIAL_ERRORS)
      setSubmitted(false)
    }
  }

  return (
    <div className="card">
      <h1 className="form-title">Student Registration Form</h1>

      <div className="field">
        <label>Name</label>
        <input type="text" name="name" placeholder="Enter name" value={form.name} onChange={handleChange} />
        {errors.name && <p className="error-msg">{errors.name}</p>}
      </div>

      <div className="field">
        <label>Username</label>
        <input type="text" name="username" placeholder="Enter username" value={form.username} onChange={handleChange} />
        {errors.username && <p className="error-msg">{errors.username}</p>}
      </div>

      <div className="field">
        <label>College</label>
        <input type="text" name="college" placeholder="Enter college" value={form.college} onChange={handleChange} />
        {errors.college && <p className="error-msg">{errors.college}</p>}
      </div>

      <div className="field">
        <label>Email</label>
        <input type="text" name="email" placeholder="Enter email" value={form.email} onChange={handleChange} />
        {errors.email && <p className="error-msg">{errors.email}</p>}
      </div>

      <div className="field">
        <label>Password</label>
        <input type="password" name="password" placeholder="Enter password" value={form.password} onChange={handleChange} />
        {errors.password && <p className="error-msg">{errors.password}</p>}
      </div>

      <div className="field">
        <label>Address</label>
        <input type="text" name="address" placeholder="Enter address" value={form.address} onChange={handleChange} />
        {errors.address && <p className="error-msg">{errors.address}</p>}
      </div>

      <button className="btn-register" onClick={handleSubmit}>Register</button>
    </div>
  )
}