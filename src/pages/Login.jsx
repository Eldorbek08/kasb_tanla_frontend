"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import FormInput from "../components/FormInput"

const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated } = useAuth()

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || "/profile"
      navigate(from, { replace: true })
    }

    if (location.state?.message) {
      setMessage(location.state.message)
    }
  }, [isAuthenticated, navigate, location])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.username.trim()) {
      newErrors.username = "Foydalanuvchi nomini kiriting"
    }

    if (!formData.password) {
      newErrors.password = "Parolni kiriting"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setMessage("")

    try {
      const result = await login(formData) // endi username + password yuboradi

      if (result.success) {
        const from = location.state?.from?.pathname || "/profile"
        navigate(from, { replace: true })
      } else {
        setErrors({ general: result.error })
      }
    } catch (error) {
      setErrors({ general: "Xatolik yuz berdi. Qaytadan urinib ko'ring." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Tizimga kirish</h2>

        {message && (
          <div className="success-message" style={{ textAlign: "center", marginBottom: "20px" }}>
            {message}
          </div>
        )}

        {errors.general && (
          <div className="error-message" style={{ textAlign: "center", marginBottom: "20px" }}>
            {errors.general}
          </div>
        )}

        <FormInput
          label="Foydalanuvchi nomi"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
          placeholder="Foydalanuvchi nomini kiriting"
        />

        <FormInput
          label="Parol"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Parolni kiriting"
        />

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Kirmoqda..." : "Kirish"}
        </button>

        <div className="link">
          Hisobingiz yo'qmi? <Link to="/register">Ro'yxatdan o'tish</Link>
        </div>
      </form>
    </div>
  )
}

export default Login
