"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { careersAPI } from "../api"
import Card from "../components/Card"

const CareerDetails = () => {
  const { id } = useParams()
  const [career, setCareer] = useState(null)
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCareerDetails = async () => {
      try {
        const [careerResponse, skillsResponse] = await Promise.all([
          careersAPI.getById(id),
          careersAPI
            .getSkills(id)
            .catch(() => ({ data: [] })), // Handle if skills endpoint doesn't exist
        ])

        setCareer(careerResponse.data)
        setSkills(skillsResponse.data.results || skillsResponse.data || [])
      } catch (error) {
        console.error("Error fetching career details:", error)
        setError("Kasb ma'lumotlarini yuklashda xatolik yuz berdi")
      } finally {
        setLoading(false)
      }
    }

    fetchCareerDetails()
  }, [id])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error || !career) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Xatolik yuz berdi</h2>
        <p>{error || "Kasb topilmadi"}</p>
        <Link to="/careers" className="btn btn-primary">
          Kasblar ro'yxatiga qaytish
        </Link>
      </div>
    )
  }

  return (
    <div className="career-details">
      <section className="section">
        <div className="container">
          <div className="career-header" style={{ marginBottom: "40px" }}>
            <Link
              to="/careers"
              className="back-link"
              style={{ color: "#667eea", marginBottom: "20px", display: "inline-block" }}
            >
              ← Kasblar ro'yxatiga qaytish
            </Link>
            <h1>{career.name}</h1>
            {career.average_salary && (
              <p className="salary" style={{ fontSize: "1.2rem", color: "#28a745", fontWeight: "600" }}>
                O'rtacha maosh: {career.average_salary.toLocaleString()} so'm
              </p>
            )}
          </div>

          <div className="grid grid-2">
            <Card>
              <h3>Kasb haqida</h3>
              <p style={{ lineHeight: "1.8" }}>{career.description}</p>

              {career.responsibilities && (
                <div style={{ marginTop: "20px" }}>
                  <h4>Asosiy vazifalar:</h4>
                  <ul style={{ paddingLeft: "20px", lineHeight: "1.6" }}>
                    {career.responsibilities.map((responsibility, index) => (
                      <li key={index}>{responsibility}</li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>

            <Card>
              <h3>Zarur ko'nikmalar</h3>
              {skills.length > 0 ? (
                <div className="skills-list">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="skill-tag"
                      style={{
                        display: "inline-block",
                        background: "#667eea",
                        color: "white",
                        padding: "8px 16px",
                        borderRadius: "20px",
                        margin: "5px",
                        fontSize: "0.9rem",
                      }}
                    >
                      {skill.name || skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p>Ko'nikmalar ma'lumoti mavjud emas</p>
              )}

              {career.education_requirements && (
                <div style={{ marginTop: "20px" }}>
                  <h4>Ta'lim talablari:</h4>
                  <p>{career.education_requirements}</p>
                </div>
              )}
            </Card>
          </div>

          {career.career_path && (
            <Card style={{ marginTop: "30px" }}>
              <h3>Karyera yo'li</h3>
              <p style={{ lineHeight: "1.8" }}>{career.career_path}</p>
            </Card>
          )}

          {career.job_market && (
            <Card style={{ marginTop: "30px" }}>
              <h3>Mehnat bozori</h3>
              <div className="grid grid-3">
                <div>
                  <h4>Talab darajasi</h4>
                  <p>{career.job_market.demand || "Ma'lumot yo'q"}</p>
                </div>
                <div>
                  <h4>O'sish sur'ati</h4>
                  <p>{career.job_market.growth_rate || "Ma'lumot yo'q"}</p>
                </div>
                <div>
                  <h4>Raqobat darajasi</h4>
                  <p>{career.job_market.competition || "Ma'lumot yo'q"}</p>
                </div>
              </div>
            </Card>
          )}

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link to="/tests" className="btn btn-primary">
              Bu kasb menga mosmi? Test topshirish
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CareerDetails
