"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { testsAPI } from "../api"
import Card from "../components/Card"

const Result = () => {
  const { id } = useParams()
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const response = await testsAPI.getResults(id)
        setResult(response.data)
      } catch (error) {
        console.error("Error fetching result:", error)
        setError("Natijalarni yuklashda xatolik yuz berdi")
      } finally {
        setLoading(false)
      }
    }

    fetchResult()
  }, [id])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error || !result) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Xatolik yuz berdi</h2>
        <p>{error || "Natija topilmadi"}</p>
        <Link to="/tests" className="btn btn-primary">
          Testlar ro'yxatiga qaytish
        </Link>
      </div>
    )
  }

  return (
    <div className="result">
      <section className="section">
        <div className="container">
          <div className="result-header" style={{ textAlign: "center", marginBottom: "50px" }}>
            <h1>Test natijalari</h1>
            <p style={{ fontSize: "1.1rem", color: "#666" }}>Sizning test natijalaringiz tayyorlandi</p>
          </div>

          <div className="grid grid-2">
            <Card>
              <h3>Tavsiya qilingan kasb</h3>
              <div className="recommended-career" style={{ textAlign: "center", padding: "20px 0" }}>
                <h2 style={{ color: "#667eea", marginBottom: "15px" }}>{result.recommended_career}</h2>
                <div
                  className="score"
                  style={{
                    fontSize: "3rem",
                    fontWeight: "bold",
                    color: "#28a745",
                    marginBottom: "10px",
                  }}
                >
                  {result.score}%
                </div>
                <p style={{ color: "#666" }}>Mos kelish darajasi</p>
              </div>

              {result.career_id && (
                <div style={{ textAlign: "center", marginTop: "20px" }}>
                  <Link to={`/careers/${result.career_id}`} className="btn btn-primary">
                    Kasb haqida batafsil
                  </Link>
                </div>
              )}
            </Card>

            <Card>
              <h3>AI tavsiyasi</h3>
              <div className="ai-recommendation">
                {result.ai_recommendation ? (
                  <p style={{ lineHeight: "1.8", fontStyle: "italic" }}>"{result.ai_recommendation}"</p>
                ) : (
                  <p>
                    Sizning javoblaringiz asosida <strong>{result.recommended_career}</strong>
                    kasbi sizga eng mos keladi. Bu sohada muvaffaqiyat qozonish uchun tegishli ko'nikmalarni
                    rivojlantiring.
                  </p>
                )}
              </div>
            </Card>
          </div>

          {result.skills_analysis && (
            <Card style={{ marginTop: "30px" }}>
              <h3>Ko'nikmalar tahlili</h3>
              <div className="skills-analysis">
                {Object.entries(result.skills_analysis).map(([skill, score]) => (
                  <div key={skill} className="skill-item" style={{ marginBottom: "15px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                      <span style={{ fontWeight: "600" }}>{skill}</span>
                      <span>{score}%</span>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: "8px",
                        background: "#e9ecef",
                        borderRadius: "4px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${score}%`,
                          height: "100%",
                          background: score >= 70 ? "#28a745" : score >= 50 ? "#ffc107" : "#dc3545",
                          transition: "width 0.3s ease",
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {result.recommendations && result.recommendations.length > 0 && (
            <Card style={{ marginTop: "30px" }}>
              <h3>Qo'shimcha tavsiyalar</h3>
              <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
                {result.recommendations.map((recommendation, index) => (
                  <li key={index}>{recommendation}</li>
                ))}
              </ul>
            </Card>
          )}

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link to="/tests" className="btn btn-outline" style={{ marginRight: "15px" }}>
              Boshqa test topshirish
            </Link>
            <Link to="/profile" className="btn btn-primary">
              Profilga o'tish
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Result
