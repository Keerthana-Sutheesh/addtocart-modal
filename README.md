# Shopping Cart Application with Fake Store API

A modern ReactJS shopping application that fetches product data from the Fake Store API and allows users to add products to a cart through an elegant modal interface.

## Features

✨ **Product Listing**
- Fetches real product data from [Fake Store API](https://fakestoreapi.com)
- Displays products in a responsive grid layout
- Shows product images, titles, ratings, and prices

🛒 **Shopping Cart**
- Add products to cart via modal interface
- Adjust quantities for each product
- View cart totals and item counts
- Remove items from cart
- Sticky cart panel for quick access

📱 **Modal Interface**
- Beautiful modal popup for adding products
- Quantity selector with increment/decrement buttons
- Real-time price calculation
- Product details display in modal

🎨 **Modern Design**
- Gradient purple theme
- Fully responsive layout (desktop, tablet, mobile)
- Smooth animations and transitions
- Clean and intuitive user interface

⚡ **Performance**
- Built with Vite for fast development and optimized production builds
- Efficient state management with React hooks
- Lazy loading of product images
- Optimized CSS and component rendering

## Tech Stack

- **Frontend Framework**: React 18+ with Hooks
- **Build Tool**: Vite
- **Styling**: CSS3 with gradients and flexbox/grid
- **API**: Fake Store API
- **Package Manager**: npm

## Project Structure

```
src/
├── components/
│   ├── ProductCard.jsx      # Individual product card component
│   ├── ProductCard.css      # Product card styles
│   ├── AddToCartModal.jsx   # Modal for adding products to cart
│   ├── AddToCartModal.css   # Modal styles
│   ├── Cart.jsx             # Shopping cart display
│   └── Cart.css             # Cart styles
├── App.jsx                  # Main application component
├── App.css                  # App layout and global styles
├── index.css                # Global CSS reset
└── main.jsx                 # React entry point
```

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5174/`

## Usage

### Adding Products to Cart

1. Browse the product grid on the left side
2. Click the "Add to Cart" button on any product
3. A modal will appear with:
   - Product image and details
   - Size and rating information
   - Quantity selector with +/- buttons
   - Real-time total price calculation
4. Adjust the quantity as needed
5. Click "Add to Cart" to confirm or "Cancel" to close

### Managing Cart

- **View Cart**: The sticky cart panel on the right shows all items
- **Update Quantity**: Use +/- buttons to change item quantities
- **Remove Items**: Click the trash icon to remove an item
- **View Total**: See the total price and item count at the bottom

## API Integration

The application fetches data from the free [Fake Store API](https://fakestoreapi.com):
- **Endpoint**: `https://fakestoreapi.com/products`
- **Returns**: Array of 20 products with details including:
  - Product ID, title, price
  - Description and category
  - Product image URL
  - Rating (rate and count)

## Key Components

### App.jsx
Main application component that:
- Fetches products from the API
- Manages cart state
- Handles modal visibility
- Coordinates all child components

### ProductCard.jsx
Displays individual product information:
- Product image
- Title (truncated to 2 lines)
- Description (truncated to 2 lines)
- Rating and review count
- Price and "Add to Cart" button

### AddToCartModal.jsx
Modal interface for adding products:
- Product preview with image
- Quantity controls (spin buttons and direct input)
- Real-time total calculation
- Confirmation and cancellation buttons

### Cart.jsx
Shopping cart sidebar:
- Lists all cart items
- Shows item images and prices
- Quantity controls for each item
- Remove button for each item
- Total price and item count summary
- Checkout button (placeholder)

## Responsive Design

The application is fully responsive with breakpoints at:
- **Desktop**: 1024px and above (two-column layout)
- **Tablet**: 768px - 1023px (adjusted grid and spacing)
- **Mobile**: Below 768px (single column layout)
- **Small Mobile**: Below 480px (compact layout)

## Features in Detail

### Error Handling
- Displays error message if API fetch fails
- Loading state while fetching products
- Graceful fallbacks for missing data

### State Management
- React hooks (useState, useEffect)
- Parent component manages:
  - Products list
  - Cart items
  - Modal visibility
  - Selected product for modal

### Local Storage (Optional Enhancement)
You can add localStorage support to persist cart:
```javascript
// Save to localStorage when cart updates
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cart))
}, [cart])

// Load from localStorage on mount
useEffect(() => {
  const savedCart = localStorage.getItem('cart')
  if (savedCart) setCart(JSON.parse(savedCart))
}, [])
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

1. **Image Lazy Loading**: Images use `loading="lazy"` attribute
2. **CSS-in-JS Minimal**: Using separate CSS files for better caching
3. **Component Memoization**: Can be added for ProductCard if performance optimization needed
4. **Sticky Positioning**: Cart uses CSS sticky for smooth scrolling

## Future Enhancements

- Add product filtering by category
- Implement search functionality
- Add product sorting options
- Integrate with payment gateway
- Add user authentication
- Persistent cart with localStorage
- Product favorites/wishlist
- User reviews and comments
- Order history tracking

## Troubleshooting

### Port Already in Use
If port 5174 is occupied, Vite will automatically try the next available port (5175, 5176, etc.)

### Products Not Loading
- Check internet connection (API requires network access)
- Verify the Fake Store API is accessible
- Check browser console for network errors

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)

## License

This project is open source and available for personal and educational use.

## Contributing

Contributions are welcome! Feel free to fork and submit pull requests.

## Support

For issues and questions, please open an issue in the repository.

---

**Happy Shopping! 🛍️**

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
