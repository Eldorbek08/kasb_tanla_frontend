"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import "./Navbar.css"

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate("/")
    setIsMenuOpen(false)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <span className="brand-text">Kasb Tanla</span>
          </Link>

          <div className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>
            <div className="navbar-nav">
              <Link to="/" className="nav-link" onClick={closeMenu}>
                Bosh sahifa
              </Link>
              <Link to="/careers" className="nav-link" onClick={closeMenu}>
                Kasblar
              </Link>
              <Link to="/blog" className="nav-link" onClick={closeMenu}>
                Blog
              </Link>
              {isAuthenticated && (
                <Link to="/tests" className="nav-link" onClick={closeMenu}>
                  Testlar
                </Link>
              )}
            </div>

            <div className="navbar-actions">
              {isAuthenticated ? (
                <div className="user-menu">
                  <Link to="/profile" className="nav-link user-link" onClick={closeMenu}>
                    <span className="user-name">{user?.full_name || user?.email}</span>
                  </Link>
                  <button onClick={handleLogout} className="btn btn-outline logout-btn">
                    Chiqish
                  </button>
                </div>
              ) : (
                <div className="auth-links">
                  <Link to="/login" className="nav-link" onClick={closeMenu}>
                    Kirish
                  </Link>
                  <Link to="/register" className="btn btn-primary" onClick={closeMenu}>
                    Ro'yxatdan o'tish
                  </Link>
                </div>
              )}
            </div>
          </div>

          <button className="navbar-toggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
