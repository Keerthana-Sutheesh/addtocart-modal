import './ProductCard.css'

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.title} 
          loading="lazy"
          title={product.title}
        />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        
        <p className="product-description">{product.description}</p>
        <div className="product-rating">
          <span className="stars">★ {product.rating?.rate || 'N/A'}</span>
          <span className="reviews">({product.rating?.count || 0} reviews)</span>
        </div>

        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.title} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
