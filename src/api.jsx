import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";


const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken") // ✅ oldingi "token" o‘rniga
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)


// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  },
)

// Auth API
export const authAPI = {
  register: (userData) => api.post("/auth/register/", userData),
  login: (credentials) => api.post("/auth/login/", credentials),
  getProfile: () => api.get("/auth/profile/"),
  updateProfile: (userData) => api.put("/auth/profile/", userData),
}

// Careers API
export const careersAPI = {
  getAll: () => api.get("/careers/"),
  getById: (id) => api.get(`/careers/${id}/`),
  getSkills: (id) => api.get(`/careers/${id}/skills/`),
}

// Tests API
export const testsAPI = {
  getAll: () => api.get("/tests/"),
  getById: (id) => api.get(`/tests/${id}/`),
  getQuestions: (id) => api.get(`/tests/${id}/questions/`),
  submitAnswers: (testId, answers) => api.post(`/tests/${testId}/submit/`, { answers }),
  getResults: (resultId) => api.get(`/results/${resultId}/`),
  getUserResults: () => api.get("/results/"),
}

// Blog API
export const blogAPI = {
  getAll: () => api.get("/blog/"),
  getById: (id) => api.get(`/blog/${id}/`),
  getRecent: (limit = 3) => api.get(`/blog/?limit=${limit}`),
}

export default api
