"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import { testsAPI } from "../api"
import Card from "../components/Card"

const Profile = () => {
  const { user, logout } = useAuth()
  const [userResults, setUserResults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUserResults = async () => {
      try {
        const response = await testsAPI.getUserResults()
        setUserResults(response.data.results || response.data)
      } catch (error) {
        console.error("Error fetching user results:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserResults()
  }, [])

  const handleLogout = () => {
    logout()
  }

  return (
    <div className="profile">
      {/* Profile Header */}
      <section className="profile-header">
        <div className="container">
          <h1>Shaxsiy kabinet</h1>
          <p>Salom, {user?.full_name || user?.email}!</p>
        </div>
      </section>

      <div className="container profile-content">
        <div className="grid grid-2">
          {/* User Info */}
          <Card>
            <div className="profile-section">
              <h3>Shaxsiy ma'lumotlar</h3>
              <div className="user-info">
                <p>
                  <strong>Ism:</strong> {user?.full_name || "Kiritilmagan"}
                </p>
                <p>
                  <strong>Email:</strong> {user?.email}
                </p>
                <p>
                  <strong>Ro'yxatdan o'tgan sana:</strong>{" "}
                  {user?.date_joined ? new Date(user.date_joined).toLocaleDateString("uz-UZ") : "Ma'lumot yo'q"}
                </p>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card>
            <div className="profile-section">
              <h3>Tezkor harakatlar</h3>
              <div className="quick-actions">
                <a href="/tests" className="btn btn-primary">
                  Yangi test topshirish
                </a>
                <a href="/careers" className="btn btn-outline">
                  Kasblarni ko'rish
                </a>
                <button onClick={handleLogout} className="btn btn-secondary">
                  Tizimdan chiqish
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Test Results */}
        <Card>
          <div className="profile-section">
            <h3>Test natijalari</h3>
            {loading ? (
              <div className="loading">
                <div className="spinner"></div>
              </div>
            ) : userResults.length > 0 ? (
              <div className="results-list">
                {userResults.map((result) => (
                  <div key={result.id} className="result-item">
                    <div className="result-info">
                      <h4>{result.test_name || "Test"}</h4>
                      <p>
                        Tavsiya qilingan kasb: <strong>{result.recommended_career}</strong>
                      </p>
                      <p>
                        Ball: <strong>{result.score}%</strong>
                      </p>
                      <p className="date">Sana: {new Date(result.created_at).toLocaleDateString("uz-UZ")}</p>
                    </div>
                    <div className="result-actions">
                      <a href={`/result/${result.id}`} className="btn btn-outline">
                        Batafsil
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>Hali test topshirmagansiz.</p>
                <a href="/tests" className="btn btn-primary">
                  Birinchi testni boshlash
                </a>
              </div>
            )}
          </div>
        </Card>

        {/* Badges */}
        <Card>
          <div className="profile-section">
            <h3>Yutuqlar</h3>
            <div className="badges">
              {user?.badges && user.badges.length > 0 ? (
                user.badges.map((badge, index) => (
                  <span key={index} className="badge">
                    {badge.name}
                  </span>
                ))
              ) : (
                <p>Hali yutuqlar yo'q. Testlarni topshirib yutuqlar yig'ing!</p>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Profile
