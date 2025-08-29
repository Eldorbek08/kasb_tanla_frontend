

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import FormInput from "../components/FormInput";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    full_name: "",
    email: "",
    password: "",
    password2: "", // <-- serializer ga mos
    age: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log();
    setLoading(true);

    try {
      const result = await register(formData);

      if (result.success) {
        navigate("/login", {
          state: {
            message: "Ro'yxatdan o'tish muvaffaqiyatli! Endi tizimga kiring."
          }
        });
      } else {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: "Xatolik yuz berdi. Qaytadan urinib ko'ring." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Ro'yxatdan o'tish</h2>

        {errors.general && (
          <div
            className="error-message"
            style={{ textAlign: "center", marginBottom: "20px" }}
          >
            {errors.general}
          </div>
        )}

        <FormInput
          label="Foydalanuvchi nomi"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        <FormInput
          label="To'liq ism"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
        />
        <FormInput
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <FormInput
          label="Parol"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <FormInput
          label="Parolni tasdiqlang"
          type="password"
          name="password2" // <-- serializer bilan bir xil bo‘lishi shart
          value={formData.password2}
          onChange={handleChange}
        />
        <FormInput
          label="Yosh"
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Yuklanmoqda..." : "Ro'yxatdan o'tish"}
        </button>

        <div className="link">
          Hisobingiz bormi? <Link to="/login">Kirish</Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
