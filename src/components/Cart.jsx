import './Cart.css'

function Cart({ cartItems, onRemove, onUpdateQuantity }) {
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <h2>🛒 Shopping Cart</h2>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <p className="empty-cart-icon">📦</p>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <h2>🛒 Shopping Cart</h2>
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-item-image" />
            
            <div className="cart-item-details">
              <h3>{item.title}</h3>
              <p className="cart-item-price">${item.price}</p>
            </div>
            
            <div className="cart-item-controls">
              <div className="quantity-control">
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="qty-btn sm"
                >
                  −
                </button>
                <span className="qty-display">{item.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="qty-btn sm"
                >
                  +
                </button>
              </div>
              
              <span className="item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              
              <button
                className="remove-btn"
                onClick={() => onRemove(item.id)}
                title="Remove from cart"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <div className="summary-row items-count">
          <span>Items:</span>
          <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  )
}

export default Cart
