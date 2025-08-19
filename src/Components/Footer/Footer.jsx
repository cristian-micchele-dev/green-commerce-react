import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Plants Shop</h3>
          <p>Las mejores plantas para tu hogar</p>
        </div>
        <div className="footer-section">
          <h4>Enlaces</h4>
          <ul>
            <li><a href="#">Inicio</a></li>
            <li><a href="#">Productos</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Síguenos</h4>
          <div className="social-links">
            <span>📱</span>
            <span>📧</span>
            <span>🌐</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Plants Shop. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer