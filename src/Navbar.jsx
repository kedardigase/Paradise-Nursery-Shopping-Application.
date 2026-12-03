import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Navbar() {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  )

  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link className="brand" to="/">Paradise Nursery</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/plants">Plants</Link>
        <Link className="cart-link" to="/cart">
          <span aria-hidden="true">Cart</span>
          <span className="cart-icon" aria-label={`${cartCount} items in cart`}>
            {' '}🛒 <span className="cart-count">{cartCount}</span>
          </span>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
