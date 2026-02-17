import { useState } from 'react'
import './AddToCartModal.css'

function AddToCartModal({ product, onConfirm, onCancel }) {

  const [quantity, setQuantity] = useState(1)

  const handleConfirm = () => {
    if (quantity > 0) {
      onConfirm(quantity)
    }
  }

 
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1
    if (value > 0) {
      setQuantity(value)
    }
  }


  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1)
  }

  const incrementQuantity = () => {
    setQuantity(quantity + 1)
  }

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
   
        <button 
          className="modal-close" 
          onClick={onCancel}
          aria-label="Close modal"
        >
          ✕
        </button>
        

        <div className="modal-body">

          <div className="modal-image">
            <img src={product.image} alt={product.title} />
          </div>
      
          <div className="modal-info">
  
            <h2>{product.title}</h2>
            
 
            <p className="modal-description">{product.description}</p>
          
            <div className="modal-rating">
              <span className="stars">★ {product.rating?.rate || 'N/A'}</span>
              <span className="reviews">({product.rating?.count || 0} reviews)</span>
            </div>
            
    
            <div className="modal-price">
              <span className="price-label">Price:</span>
              <span className="price-value">${product.price}</span>
            </div>
      
            <div className="quantity-section">
              <label htmlFor="quantity">Quantity:</label>
              <div className="quantity-controls">
     
                <button 
                  className="qty-btn"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                
             
                <input
                  type="number"
                  id="quantity"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="qty-input"
                  aria-label="Select quantity"
                />
                
     
                <button 
                  className="qty-btn"
                  onClick={incrementQuantity}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
            
            
            <div className="total-price">
              Total: <span>${(product.price * quantity).toFixed(2)}</span>
            </div>
            
         
            <div className="modal-actions">
              <button 
                className="btn-confirm" 
                onClick={handleConfirm}
                aria-label="Confirm add to cart"
              >
                Add to Cart
              </button>
              <button 
                className="btn-cancel" 
                onClick={onCancel}
                aria-label="Cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddToCartModal
