
import "./Navbar.css"
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="navbar-container">
        <nav className="navbar">
            <Link to="/" className="navbar-brand"> 
              <h1 className="navbar-logo">Plants Shop</h1>

            </Link>
            <div className="navbar-nav">
              <Link to="/" className="nav-link">Inicio</Link>
              <Link to="/cart" className="cart-link"> 
                <h2 className="navbar-cart">🛒</h2>
              </Link>
            </div>
        </nav>
    </div>
  )
}

export default Navbar