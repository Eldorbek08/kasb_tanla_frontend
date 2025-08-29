"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { blogAPI } from "../api"
import Card from "../components/Card"

const Home = () => {
  const { isAuthenticated } = useAuth()
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        const response = await blogAPI.getRecent(3)
        setRecentPosts(response.data.results || response.data)
      } catch (error) {
        console.error("Error fetching recent posts:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRecentPosts()
  }, [])

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Kelajakdagi kasbingizni toping</h1>
          <p>AI yordamida shaxsiy qobiliyatlaringizga mos kasbni aniqlang va muvaffaqiyatli karyera yo'lini boshlang</p>
          {isAuthenticated ? (
            <Link to="/tests" className="btn btn-primary">
              Testni boshlash
            </Link>
          ) : (
            <Link to="/register" className="btn btn-primary">
              Ro'yxatdan o'tish
            </Link>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Nima uchun Kasb Tanla?</h2>
          <p className="section-subtitle">
            Zamonaviy texnologiyalar yordamida eng to'g'ri kasbni tanlashda yordam beramiz
          </p>

          <div className="grid grid-3">
            <Card>
              <div className="feature-icon">🤖</div>
              <h3>AI Tavsiyasi</h3>
              <p>Sun'iy intellekt yordamida sizning qobiliyat va qiziqishlaringizga mos kasblarni tavsiya qilamiz</p>
            </Card>

            <Card>
              <div className="feature-icon">📊</div>
              <h3>Batafsil Tahlil</h3>
              <p>Har bir kasb bo'yicha batafsil ma'lumot, zarur ko'nikmalar va o'rtacha maosh haqida bilib oling</p>
            </Card>

            <Card>
              <div className="feature-icon">🎯</div>
              <h3>Shaxsiy Yo'nalish</h3>
              <p>Testlar natijasiga ko'ra individual o'qish rejasi va rivojlanish yo'nalishini oling</p>
            </Card>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <h2 className="section-title">Qanday ishlaydi?</h2>

          <div className="grid grid-3">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Ro'yxatdan o'ting</h3>
              <p>Tizimga kirish uchun oddiy ro'yxatdan o'tish jarayonini bajaring</p>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <h3>Test topshiring</h3>
              <p>Qiziqishlar va qobiliyatlaringizni aniqlash uchun testlarni bajaring</p>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <h3>Natijani oling</h3>
              <p>AI tavsiyasi asosida sizga mos kasblar va yo'nalishlarni bilib oling</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">So'nggi maqolalar</h2>
          <p className="section-subtitle">Karyera rivojlantirish va kasb tanlash bo'yicha foydali maslahatlar</p>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="grid grid-3">
              {recentPosts.map((post) => (
                <Card key={post.id} className="blog-card">
                  <img src={post.image || "/placeholder.svg?height=200&width=300&query=blog post"} alt={post.title} />
                  <div className="blog-card-content">
                    <h3>{post.title}</h3>
                    <p>{post.excerpt || post.content?.substring(0, 100) + "..."}</p>
                    <div className="blog-meta">
                      <span className="date">{new Date(post.created_at).toLocaleDateString("uz-UZ")}</span>
                    </div>
                    <Link to={`/blog/${post.id}`} className="btn btn-outline">
                      Batafsil
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link to="/blog" className="btn btn-outline">
              Barcha maqolalar
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="section"
        style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white" }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <h2>Bugun o'z kelajagingizni boshlang!</h2>
          <p style={{ fontSize: "1.1rem", marginBottom: "30px", opacity: 0.9 }}>
            Minglab foydalanuvchi o'z kasbini topdi. Navbat sizda!
          </p>
          {!isAuthenticated && (
            <Link to="/register" className="btn" style={{ background: "white", color: "#667eea" }}>
              Bepul boshlash
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home
