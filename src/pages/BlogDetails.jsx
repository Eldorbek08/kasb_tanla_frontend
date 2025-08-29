"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { blogAPI } from "../api"

const BlogDetails = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await blogAPI.getById(id)
        setPost(response.data)
      } catch (error) {
        console.error("Error fetching blog post:", error)
        setError("Maqolani yuklashda xatolik yuz berdi")
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [id])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Xatolik yuz berdi</h2>
        <p>{error || "Maqola topilmadi"}</p>
        <Link to="/blog" className="btn btn-primary">
          Blog sahifasiga qaytish
        </Link>
      </div>
    )
  }

  return (
    <div className="blog-details">
      <div className="container">
        <article className="blog-article" style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div className="article-header" style={{ marginBottom: "40px" }}>
            <Link
              to="/blog"
              className="back-link"
              style={{ color: "#667eea", marginBottom: "20px", display: "inline-block" }}
            >
              ← Blog sahifasiga qaytish
            </Link>

            {post.image && (
              <img
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                style={{
                  width: "100%",
                  height: "400px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  marginBottom: "30px",
                }}
              />
            )}

            <h1 style={{ fontSize: "2.5rem", marginBottom: "20px", lineHeight: "1.2" }}>{post.title}</h1>

            <div
              className="article-meta"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                color: "#666",
                fontSize: "0.9rem",
                paddingBottom: "20px",
                borderBottom: "1px solid #eee",
              }}
            >
              <span>📅 {new Date(post.created_at).toLocaleDateString("uz-UZ")}</span>
              {post.author && <span>👤 {post.author}</span>}
              {post.read_time && <span>⏱️ {post.read_time} daqiqa o'qish</span>}
            </div>
          </div>

          <div
            className="article-content"
            style={{
              lineHeight: "1.8",
              fontSize: "1.1rem",
              color: "#333",
            }}
          >
            {post.content.split("\n").map((paragraph, index) => (
              <p key={index} style={{ marginBottom: "20px" }}>
                {paragraph}
              </p>
            ))}
          </div>

          {post.tags && post.tags.length > 0 && (
            <div
              className="article-tags"
              style={{
                marginTop: "40px",
                paddingTop: "20px",
                borderTop: "1px solid #eee",
              }}
            >
              <h4 style={{ marginBottom: "15px" }}>Teglar:</h4>
              <div>
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    style={{
                      display: "inline-block",
                      background: "#f8f9fa",
                      color: "#667eea",
                      padding: "6px 12px",
                      borderRadius: "15px",
                      margin: "5px",
                      fontSize: "0.9rem",
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div
            className="article-actions"
            style={{
              textAlign: "center",
              marginTop: "50px",
              paddingTop: "30px",
              borderTop: "1px solid #eee",
            }}
          >
            <Link to="/blog" className="btn btn-outline" style={{ marginRight: "15px" }}>
              Boshqa maqolalar
            </Link>
            <Link to="/tests" className="btn btn-primary">
              Test topshirish
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}

export default BlogDetails
