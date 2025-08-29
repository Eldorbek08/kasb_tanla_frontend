"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { blogAPI } from "../api"
import Card from "../components/Card"

const Blog = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredPosts, setFilteredPosts] = useState([])

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await blogAPI.getAll()
        setPosts(response.data.results || response.data)
        setFilteredPosts(response.data.results || response.data)
      } catch (error) {
        console.error("Error fetching blog posts:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  useEffect(() => {
    const filtered = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredPosts(filtered)
  }, [searchTerm, posts])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <div className="blog">
      <section className="section">
        <div className="container">
          <h1 className="section-title">Blog</h1>
          <p className="section-subtitle">Karyera rivojlantirish va kasb tanlash bo'yicha foydali maqolalar</p>

          {/* Search */}
          <div className="search-section" style={{ marginBottom: "40px", textAlign: "center" }}>
            <input
              type="text"
              placeholder="Maqolalar bo'yicha qidirish..."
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
              {filteredPosts.map((post) => (
                <Card key={post.id} className="blog-card">
                  <img src={post.image || "/placeholder.svg?height=200&width=300&query=blog post"} alt={post.title} />
                  <div className="blog-card-content">
                    <h3>{post.title}</h3>
                    <p>{post.excerpt || post.content?.substring(0, 150) + "..."}</p>
                    <div className="blog-meta" style={{ marginBottom: "15px" }}>
                      <span className="date" style={{ color: "#999", fontSize: "0.9rem" }}>
                        {new Date(post.created_at).toLocaleDateString("uz-UZ")}
                      </span>
                      {post.author && (
                        <span style={{ color: "#999", fontSize: "0.9rem", marginLeft: "15px" }}>
                          Muallif: {post.author}
                        </span>
                      )}
                    </div>
                    <Link to={`/blog/${post.id}`} className="btn btn-primary">
                      To'liq o'qish
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {!loading && filteredPosts.length === 0 && (
            <div className="empty-state" style={{ textAlign: "center", padding: "60px 20px" }}>
              <h3>Maqolalar topilmadi</h3>
              <p>Qidiruv so'zingizni o'zgartirib ko'ring</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Blog
