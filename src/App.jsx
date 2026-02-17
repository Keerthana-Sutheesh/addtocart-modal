import { useState, useEffect } from 'react'
import './App.css'
import ProductCard from './components/ProductCard'
import AddToCartModal from './components/AddToCartModal'
import CartModal from './components/CartModal'

function App() {
  const [products, setProducts] = useState([])

  const [cart, setCart] = useState([])

  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  
  const [showCartModal, setShowCartModal] = useState(false)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [alert, setAlert] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch('https://fakestoreapi.com/products')
        if (!response.ok) throw new Error('Failed to fetch products')
        const data = await response.json()
        setProducts(data)
        setError(null)
      } catch (err) {
        setError(err.message)
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])


  const showAlert = (message) => {
    setAlert(message)
    setTimeout(() => setAlert(null), 3000)
  }

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    
    if (existingItem) {
      showAlert('Item already added to the cart')
      return
    }
    
    setSelectedProduct(product)
    setShowAddModal(true)
  }


  const handleConfirmAddToCart = (quantity) => {
    setCart([...cart, { ...selectedProduct, quantity }])
    showAlert(`${selectedProduct.title} added to cart!`)
    setShowAddModal(false)
    setSelectedProduct(null)
  }

  const handleRemoveFromCart = (productId, productTitle) => {
    setCart(cart.filter(item => item.id !== productId))
    showAlert(`${productTitle} removed from cart`)
  }


  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      const product = cart.find(item => item.id === productId)
      handleRemoveFromCart(productId, product.title)
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ))
    }
  }

  const closeAddModal = () => {
    setShowAddModal(false)
    setSelectedProduct(null)
  }

  if (loading) return <div className="loading">Loading products...</div>

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛍️ Fake Store Shop</h1>
        <button 
          className="cart-button"
          onClick={() => setShowCartModal(true)}
        >
          🛒 View Cart ({cart.length})
        </button>
      </header>

      {alert && <div className="alert-message">{alert}</div>}
      {error && <div className="error-message">Error: {error}</div>}


      <div className="app-container">
       
        <div className="products-section">
          <h2>Available Products</h2>
          <div className="products-grid">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </div>

      {showAddModal && selectedProduct && (
        <AddToCartModal
          product={selectedProduct}
          onConfirm={handleConfirmAddToCart}
          onCancel={closeAddModal}
        />
      )}

      {showCartModal && (
        <CartModal
          cartItems={cart}
          onRemove={handleRemoveFromCart}
          onUpdateQuantity={handleUpdateQuantity}
          onClose={() => setShowCartModal(false)}
        />
      )}
    </div>
  )
}

export default App
