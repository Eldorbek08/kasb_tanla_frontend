"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { careersAPI } from "../api"
import Card from "../components/Card"

const Careers = () => {
  const [careers, setCareers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredCareers, setFilteredCareers] = useState([])

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const response = await careersAPI.getAll()
        setCareers(response.data.results || response.data)
        setFilteredCareers(response.data.results || response.data)
      } catch (error) {
        console.error("Error fetching careers:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCareers()
  }, [])

  useEffect(() => {
    const filtered = careers.filter(
      (career) =>
        career.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        career.description.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredCareers(filtered)
  }, [searchTerm, careers])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <div className="careers">
      <section className="section">
        <div className="container">
          <h1 className="section-title">Kasblar ro'yxati</h1>
          <p className="section-subtitle">Turli sohalardagi kasblar haqida batafsil ma'lumot oling</p>

          {/* Search */}
          <div className="search-section" style={{ marginBottom: "40px", textAlign: "center" }}>
            <input
              type="text"
              placeholder="Kasb nomi bo'yicha qidirish..."
              value={searchTerm}
              onChange={handleSearch}
              className="form-input"
              style={{ maxWidth: "400px", margin: "0 auto" }}
            />
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="grid grid-3">
              {filteredCareers.map((career) => (
                <Card key={career.id} className="career-card">
                  <h3>{career.name}</h3>
                  <p>{career.description}</p>
                  {career.average_salary && (
                    <p className="salary">O'rtacha maosh: {career.average_salary.toLocaleString()} so'm</p>
                  )}
                  <div style={{ marginTop: "20px" }}>
                    <Link to={`/careers/${career.id}`} className="btn btn-primary">
                      Batafsil
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {!loading && filteredCareers.length === 0 && (
            <div className="empty-state" style={{ textAlign: "center", padding: "60px 20px" }}>
              <h3>Kasblar topilmadi</h3>
              <p>Qidiruv so'zingizni o'zgartirib ko'ring</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Careers
