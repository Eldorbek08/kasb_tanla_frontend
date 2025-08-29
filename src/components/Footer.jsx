import { Link } from "react-router-dom"
import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Kasb Tanla</h3>
            <p className="footer-description">
              AI yordamida eng mos kasbni toping va karyerangizni boshlang. Professional yo'nalish tanlashda sizga
              yordam beramiz.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">
                Facebook
              </a>
              <a href="#" className="social-link">
                Instagram
              </a>
              <a href="#" className="social-link">
                Telegram
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Sahifalar</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Bosh sahifa</Link>
              </li>
              <li>
                <Link to="/careers">Kasblar</Link>
              </li>
              <li>
                <Link to="/tests">Testlar</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Yordam</h4>
            <ul className="footer-links">
              <li>
                <a href="#">Qo'llab-quvvatlash</a>
              </li>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Maxfiylik siyosati</a>
              </li>
              <li>
                <a href="#">Foydalanish shartlari</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Aloqa</h4>
            <div className="contact-info">
              <p>Email: info@kasbtanla.uz</p>
              <p>Telefon: +998 90 123 45 67</p>
              <p>Manzil: Toshkent, O'zbekiston</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Kasb Tanla. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
