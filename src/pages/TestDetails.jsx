"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { testsAPI } from "../api"
import Card from "../components/Card"

const TestDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [test, setTest] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const [testResponse, questionsResponse] = await Promise.all([testsAPI.getById(id), testsAPI.getQuestions(id)])

        setTest(testResponse.data)
        setQuestions(questionsResponse.data.results || questionsResponse.data)
      } catch (error) {
        console.error("Error fetching test data:", error)
        setError("Test ma'lumotlarini yuklashda xatolik yuz berdi")
      } finally {
        setLoading(false)
      }
    }

    fetchTestData()
  }, [id])

  const handleAnswer = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    setSubmitting(true)

    try {
      const response = await testsAPI.submitAnswers(id, answers)
      navigate(`/result/${response.data.result_id || response.data.id}`)
    } catch (error) {
      console.error("Error submitting test:", error)
      setError("Test natijalarini yuborishda xatolik yuz berdi")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error || !test) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Xatolik yuz berdi</h2>
        <p>{error || "Test topilmadi"}</p>
        <button onClick={() => navigate("/tests")} className="btn btn-primary">
          Testlar ro'yxatiga qaytish
        </button>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="test-details">
      <div className="container">
        <div className="test-header" style={{ marginBottom: "30px" }}>
          <h1>{test.name}</h1>
          <div
            className="progress-bar"
            style={{
              width: "100%",
              height: "8px",
              background: "#e9ecef",
              borderRadius: "4px",
              overflow: "hidden",
              marginTop: "20px",
            }}
          >
            <div
              className="progress-fill"
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                transition: "width 0.3s ease",
              }}
            ></div>
          </div>
          <p style={{ marginTop: "10px", color: "#666" }}>
            Savol {currentQuestion + 1} / {questions.length}
          </p>
        </div>

        {currentQ && (
          <Card className="question-card">
            <h3 className="question-title">{currentQ.text}</h3>

            {currentQ.type === "multiple_choice" && (
              <div className="options">
                {currentQ.options.map((option, index) => (
                  <label key={index} className={`option ${answers[currentQ.id] === option ? "selected" : ""}`}>
                    <input
                      type="radio"
                      name={`question_${currentQ.id}`}
                      value={option}
                      checked={answers[currentQ.id] === option}
                      onChange={() => handleAnswer(currentQ.id, option)}
                      style={{ display: "none" }}
                    />
                    {option}
                  </label>
                ))}
              </div>
            )}

            {currentQ.type === "scale" && (
              <div className="scale-options">
                <div
                  className="scale-labels"
                  style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}
                >
                  <span>Umuman mos kelmaydi</span>
                  <span>To'liq mos keladi</span>
                </div>
                <div className="scale-buttons">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      className={`scale-btn ${answers[currentQ.id] === value ? "selected" : ""}`}
                      onClick={() => handleAnswer(currentQ.id, value)}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div
              className="question-actions"
              style={{ marginTop: "30px", display: "flex", justifyContent: "space-between" }}
            >
              <button onClick={handlePrevious} disabled={currentQuestion === 0} className="btn btn-secondary">
                Oldingi
              </button>

              {currentQuestion === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !answers[currentQ.id]}
                  className="btn btn-primary"
                >
                  {submitting ? "Yuborilmoqda..." : "Yakunlash"}
                </button>
              ) : (
                <button onClick={handleNext} disabled={!answers[currentQ.id]} className="btn btn-primary">
                  Keyingi
                </button>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export default TestDetails
