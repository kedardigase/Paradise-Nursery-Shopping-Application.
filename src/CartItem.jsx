import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  decreaseQuantity,
  increaseQuantity,
  removeItem,
} from './CartSlice.jsx'
import Navbar from './Navbar.jsx'

function CartItem() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const [message, setMessage] = useState('')

  const totalAmount = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <>
      <Navbar />
      <main className="cart-page">
        <h1>Shopping Cart</h1>
        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link className="primary-button" to="/plants">Continue Shopping</Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.thumbnail} alt={item.name} />
                  <div className="cart-item-details">
                    <h2>{item.name}</h2>
                    <p>Unit price: ${item.price}</p>
                    <div className="quantity-controls">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => dispatch(increaseQuantity(item.id))}
                      >
                        +
                      </button>
                    </div>
                    <p className="item-total">Total: ${item.price * item.quantity}</p>
                  </div>
                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Delete
                  </button>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <h2>Total Cart Amount: ${totalAmount}</h2>
              <div className="cart-actions">
                <Link className="secondary-button" to="/plants">Continue Shopping</Link>
                <button
                  className="checkout-button"
                  type="button"
                  onClick={() => setMessage('Coming Soon')}
                >
                  Checkout
                </button>
              </div>
              {message && <p className="checkout-message" role="status">{message}</p>}
            </div>
          </>
        )}
      </main>
    </>
  )
}

export default CartItem
