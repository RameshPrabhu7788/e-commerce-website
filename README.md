# ShopHub - eCommerce Website Frontend

A fully functional eCommerce website frontend built with React, Tailwind CSS, and Vite. Features user authentication, product browsing with filters, shopping cart, and checkout functionality.

## ✨ Features

### 🔐 Authentication
- **Signup Page**: Create new account with email validation
- **Login Page**: Secure login with email and password
- **Session Persistence**: User data stored in localStorage
- **Protected Routes**: Cart, Wishlist, and Checkout pages require authentication

### 🛍️ Product Management
- **Product Listing**: Browse all products with images, prices, and ratings
- **Search Functionality**: Search products by name or description
- **Category Filters**: Filter products by category (Electronics, Clothing, Footwear, Accessories)
- **Sorting Options**: Sort by name, price (low-high, high-low), and rating
- **Product Details**: View detailed product information with image slider
- **Image Slider**: Multiple product images with navigation controls
- **Related Products**: See similar products in the same category

### ❤️ Wishlist
- **Add/Remove from Wishlist**: Toggle products to save for later
- **Wishlist Page**: View all saved products
- **Persistent Storage**: Wishlist data saved in localStorage

### 🛒 Shopping Cart
- **Add to Cart**: Add products with custom quantities
- **Quantity Management**: Increase/decrease item quantities
- **Remove Items**: Delete products from cart
- **Cart Summary**: View subtotal, tax, and total price
- **Persistent Cart**: Cart data saved in localStorage
- **Cart Counter**: Badge on header showing number of items

### 💳 Checkout
- **Address Form**: Collect shipping information
- **Payment Details**: Enter card information (demo purposes)
- **Form Validation**: Validate all required fields
- **Order Summary**: Review items and total before purchase
- **Order Confirmation**: Success page with order number

### 📱 Design & UX
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Smooth Animations**: Fade-in and slide-up animations throughout
- **Hover Effects**: Interactive hover states on buttons and cards
- **Mobile Menu**: Collapse navigation on mobile devices
- **Color Scheme**: Professional primary (red) and secondary (teal) colors
- **Clean Layout**: Modern, minimalist interface

## 🛠 Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v3
- **Routing**: React Router v6
- **State Management**: React Context API
- **Storage**: Browser localStorage

## 📂 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.jsx      # Navigation header
│   └── ProductCard.jsx # Product card component
├── context/            # Context providers
│   ├── CartContext.jsx # Cart state management
│   └── AuthContext.jsx # Authentication state
├── pages/              # Page components
│   ├── Home.jsx        # Home page with featured products
│   ├── Products.jsx    # Products listing with filters
│   ├── ProductDetails.jsx # Product detail page with slider
│   ├── Cart.jsx        # Shopping cart page
│   ├── Wishlist.jsx    # Wishlist page
│   ├── Checkout.jsx    # Checkout page
│   ├── Login.jsx       # Login page
│   └── Signup.jsx      # Signup page
├── data/               # Static data
│   └── products.js     # Sample products and categories
├── App.jsx             # Main app with routing
├── main.jsx            # React entry point
└── index.css           # Tailwind directives
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Start development server**:
```bash
npm run dev
```

3. **Open in browser**:
```
http://localhost:5173
```

### Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (if configured)

## 📖 Usage Guide

### Signup & Login
1. Click "Sign Up" button in header to create account
2. Enter full name, email, and password
3. Confirm password and create account
4. Or use demo account:
   - **Email**: demo@example.com
   - **Password**: demo123

### Browse Products
1. Click "Products" in navigation menu
2. Use **search bar** to find products by name
3. Filter by **category** using category buttons
4. **Sort** products by name, price, or rating
5. Click on any product card for detailed view

### Shopping
1. Click **"Add to Cart"** button on product card
2. Click **heart icon** to add/remove from Wishlist
3. Adjust **quantity** in product details page before adding
4. View cart by clicking **"Cart"** in header
5. Update quantities or remove items from cart

### Checkout
1. Click **"Proceed to Checkout"** from cart page
2. Fill in all **shipping information**
3. Enter **payment details** (demo - no real processing)
4. Review **order summary**
5. Click **"Place Order"**
6. See **order confirmation** with order number

## 🎨 Features in Detail

### State Management (Context API)

**CartContext**:
- Manages cart items and wishlist state
- Handles add, remove, and update operations
- Persists data to browser localStorage
- Provides `getTotalPrice()` function for calculations

**AuthContext**:
- Manages user authentication state
- Handles signup and login operations
- Stores user data in localStorage
- Provides logout functionality

### Animations

- **fadeIn**: 0.3s opacity fade animation
- **slideUp**: 0.3s slide up with opacity animation
- **hover effects**: Scale and shadow transitions

### Responsive Design

- **Mobile**: < 640px (1 column, stacked layout)
- **Tablet**: 640px - 1024px (2-3 columns)
- **Desktop**: > 1024px (3-4 columns, full features)

## 📊 Sample Data

The app includes 8 pre-loaded products across 4 categories:

| Category | Products |
|----------|----------|
| **Electronics** | Wireless Headphones, Smart Watch, Portable Speaker |
| **Clothing** | Winter Jacket |
| **Footwear** | Running Shoes |
| **Accessories** | Backpack, Sunglasses, Smartphone Stand |

All products have:
- High-quality images from Unsplash
- Prices ranging from $29.99 to $199.99
- Ratings from 4.3 to 4.8 stars
- Multiple product images for slider
- Detailed descriptions

## 💾 localStorage Keys

| Key | Content |
|-----|---------|
| `cart` | Array of cart items with quantities |
| `wishlist` | Array of saved wishlist products |
| `user` | Current user object with profile data |

## 🎯 Demo Account

**Pre-configured for testing:**
- Email: `demo@example.com`
- Password: `demo123`

## 🔄 How It Works

### Authentication Flow
1. User fills signup form → Validation → Save to localStorage
2. On page refresh, app checks localStorage for user data
3. Protected routes redirect to login if user not authenticated

### Cart Flow
1. Add product → Context updates cart state
2. Cart saved to localStorage after each change
3. On refresh, app loads cart from localStorage
4. New session preserves previous cart data

### Checkout Flow
1. Validate form fields
2. Simulate payment processing (1.5s delay)
3. Clear cart and show confirmation
4. Generate order number

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#FF6B6B',      // Red
  secondary: '#4ECDC4',    // Teal
  dark: '#1A1A1A',         // Dark
  light: '#F7F7F7',        // Light
}
```

### Animations
Add/modify keyframes in `tailwind.config.js`:
```javascript
keyframes: {
  fadeIn: { /* ... */ },
  slideUp: { /* ... */ },
}
```

## 📱 Browser Support

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)

## ⚡ Performance

- **Bundle Size**: Optimized with Vite
- **Fast Load Time**: Code splitting and lazy loading
- **Smooth Animations**: CSS transitions (GPU accelerated)
- **Efficient Rendering**: React Context with proper memoization

## 🔒 Security Notes

- ⚠️ **Demo Only**: This uses localStorage (client-side only)
- ⚠️ **No Real Payments**: Payment form is for demonstration
- ✅ **For Production**: Implement backend authentication and payment processing

## ♿ Accessibility

- ✓ Semantic HTML structure
- ✓ Clear focus states on form inputs
- ✓ Proper label associations
- ✓ Keyboard navigation support
- ✓ Color contrast compliance

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process or use different port
npm run dev -- --port 3000
```

### Module not found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Tailwind not applied
```bash
# Rebuild Tailwind cache
npm run build
```

## 🚀 Deployment

### Build for production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set build command: `npm run build`
4. Set output directory: `dist`

## 📝 Future Enhancements

- [ ] Backend API integration with Node.js/Express
- [ ] Real payment processing (Stripe integration)
- [ ] User profile and account management
- [ ] Order history and tracking
- [ ] Product reviews and ratings
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Multiple payment methods
- [ ] Inventory management
- [ ] Advanced search filters

## 🤝 Contributing

This is an educational project. Feel free to fork, modify, and enhance it!

## 📄 License

Open source - available for educational and commercial use.

## 👨‍💻 Author

Built as a comprehensive eCommerce frontend template using modern React practices and Tailwind CSS.

---

**Start shopping now! 🎉**

Visit `http://localhost:5173` to see the app in action.

For support or issues, create an issue in the repository.
