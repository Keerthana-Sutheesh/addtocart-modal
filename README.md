# Shopping Cart Application with Fake Store API

A modern ReactJS shopping application that fetches product data from the Fake Store API and allows users to add products to a cart through an elegant modal interface.

## Features

 **Product Listing**
- Fetches real product data from [Fake Store API](https://fakestoreapi.com)
- Displays products in a responsive grid layout
- Shows product images, titles, ratings, and prices

 **Shopping Cart**
- Add products to cart via modal interface
- Adjust quantities for each product
- View cart totals and item counts
- Remove items from cart
- Sticky cart panel for quick access

 **Modal Interface**
- Beautiful modal popup for adding products
- Quantity selector with increment/decrement buttons
- Real-time price calculation
- Product details display in modal

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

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

The application fetches data from the free [Fake Store API](https://fakestoreapi.com)







