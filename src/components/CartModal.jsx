
import './CartModal.css'

function CartModal({ cartItems, onRemove, onUpdateQuantity, onClose }) {

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
 
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🛒 Shopping Cart</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p className="empty-cart-icon">📦</p>
              <p>Your cart is empty</p>
              <p className="empty-cart-hint">Add products to get started!</p>
            </div>
          ) : (
            <>
              <div className="cart-items-container">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="cart-item-image" 
                    />
                    <div className="cart-item-details">
                      <h3>{item.title}</h3>
                      <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    </div>

                    <div className="cart-item-controls">
                      <div className="quantity-control">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="qty-btn"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="qty-display">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="qty-btn"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      
                      <span className="item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        className="remove-btn"
                        onClick={() => onRemove(item.id, item.title)}
                        title="Remove from cart"
                        aria-label={`Remove ${item.title} from cart`}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Total Items:</span>
                  <span className="summary-value">{totalItems}</span>
                </div>
                <div className="summary-row total">
                  <span>Total Price:</span>
                  <span className="summary-value">${totalPrice.toFixed(2)}</span>
                </div>
                <button className="checkout-btn" onClick={onClose}>
                  Continue Shopping
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default CartModal
