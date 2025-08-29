"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { testsAPI } from "../api"
import Card from "../components/Card"

const Tests = () => {
  const [tests, setTests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const response = await testsAPI.getAll()
        setTests(response.data.results || response.data)
      } catch (error) {
        console.error("Error fetching tests:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTests()
  }, [])

  return (
    <div className="tests">
      <section className="section">
        <div className="container">
          <h1 className="section-title">Testlar</h1>
          <p className="section-subtitle">Qobiliyat va qiziqishlaringizni aniqlash uchun testlarni bajaring</p>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="grid grid-2">
              {tests.map((test) => (
                <Card key={test.id}>
                  <h3>{test.name}</h3>
                  <p>{test.description}</p>

                  <div className="test-info" style={{ margin: "20px 0" }}>
                    {test.duration && (
                      <p>
                        <strong>Davomiyligi:</strong> {test.duration} daqiqa
                      </p>
                    )}
                    {test.questions_count && (
                      <p>
                        <strong>Savollar soni:</strong> {test.questions_count}
                      </p>
                    )}
                    {test.difficulty && (
                      <p>
                        <strong>Qiyinlik darajasi:</strong> {test.difficulty}
                      </p>
                    )}
                  </div>

                  <Link to={`/tests/${test.id}`} className="btn btn-primary">
                    Testni boshlash
                  </Link>
                </Card>
              ))}
            </div>
          )}

          {!loading && tests.length === 0 && (
            <div className="empty-state" style={{ textAlign: "center", padding: "60px 20px" }}>
              <h3>Testlar mavjud emas</h3>
              <p>Hozircha testlar qo'shilmagan</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Tests
