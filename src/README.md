# ShopHub - Complete Ecommerce Platform

A fully-featured, production-ready ecommerce web application built with React, TypeScript, and Tailwind CSS. Features include persistent data storage, advanced search, analytics dashboard, order tracking, product variants, flash sales, dark mode, and much more!

## 🚀 Features

### Core Shopping Experience
- **Product Browsing & Discovery**
  - Grid/list view with responsive design
  - Advanced filtering by category, price range, rating
  - **Search Autocomplete** with product suggestions, recent searches, and popular searches
  - Sort by price, rating, popularity, newest
  - Sale and in-stock filters
  - **Flash Sales** with countdown timer
  
- **Product Details**
  - **Image Gallery** with multiple images and zoom functionality
  - **Product Variants** (color, size, material selection)
  - Detailed descriptions and specifications
  - Customer reviews and ratings
  - Related product recommendations
  - Stock availability indicators
  - Add to cart/wishlist functionality

### Shopping Cart & Checkout
- **Smart Shopping Cart**
  - **Persistent Cart** - Cart data saved to localStorage
  - Real-time price calculations
  - Quantity management with stock validation
  - Tax and shipping calculations (free shipping over $100)
  - Coupon code system (SAVE10, SAVE20, FLAT50)
  
- **Seamless Checkout**
  - Multi-step checkout process
  - Shipping address management
  - Multiple payment options (Credit Card, PayPal, Apple Pay)
  - Order confirmation with tracking number
  - Automatic inventory updates
  - **Order Tracking** with visual timeline and status updates

### User Features
- **Account Management**
  - **Persistent Login** - User session saved to localStorage
  - User registration and login
  - Profile management
  - Order history with **track order** functionality
  - Address book (multiple saved addresses)
  - Password and security settings
  - Notification preferences
  
- **Wishlist**
  - **Persistent Wishlist** - Saved to localStorage
  - Save favorite products
  - Quick add to cart from wishlist
  - Easy wishlist management
  
- **Recently Viewed**
  - **Persistent History** - Saved to localStorage
  - Automatic tracking of browsing history
  - Quick access to previously viewed products

### Advanced Features
- **Product Comparison**
  - Compare up to 4 products side-by-side
  - Feature-by-feature comparison
  - Price and rating comparison
  - Direct add to cart from comparison
  
- **Reviews & Ratings**
  - Leave product reviews (logged-in users)
  - Star rating system
  - Edit and delete own reviews
  - Average rating calculations
  
- **Promotional Features**
  - Promotional banner slider
  - Sale badges and discounts
  - Newsletter subscription
  - Customer testimonials

### Admin Dashboard
- **Product Management**
  - Add, edit, delete products
  - Update pricing and inventory
  - Manage product categories and variants
  - Stock level monitoring
  - **Export Products to CSV**
  
- **Order Management**
  - View all orders
  - Update order status
  - Order tracking
  - **Export Orders to CSV**
  
- **Analytics Dashboard**
  - **Interactive Charts** (Sales trend, revenue by category, orders overview)
  - Real-time statistics (revenue, orders, customers, products sold)
  - Trend indicators with percentage changes
  - Visual data representation using Recharts
  
- **Access**: Login with `admin@shop.com` to access admin features

### Customer Support
- **Help & Support**
  - Comprehensive FAQ section
  - Contact form
  - Quick action buttons (fixed position)
  - Email and phone support info
  
### UI/UX Features
- **Responsive Design**
  - Mobile-first approach
  - Tablet and desktop optimized
  - Touch-friendly interfaces
  
- **Dark Mode**
  - **Theme Switcher** with light/dark mode
  - **Theme Persistence** - Preference saved to localStorage
  - Seamless theme transitions
  
- **Loading States**
  - Skeleton loaders for better UX
  - Loading spinners
  - Progressive content loading
  
- **Notifications**
  - Toast notifications for user actions
  - Success, error, and info messages
  - Non-intrusive design
  
- **Accessibility**
  - ARIA labels and descriptions
  - Keyboard navigation support
  - Screen reader friendly

## 🛠️ Technology Stack

- **Frontend Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v4.0
- **UI Components**: Shadcn/ui component library
- **Charts**: Recharts for analytics visualization
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useMemo, useEffect)
- **Data Persistence**: LocalStorage for cart, wishlist, user session, and theme
- **Notifications**: Sonner
- **Form Handling**: React Hook Form with Zod validation

## 📁 Project Structure

```
├── components/
│   ├── AdminDashboard.tsx        # Admin panel with analytics
│   ├── AnalyticsDashboard.tsx    # Charts and statistics
│   ├── AuthModal.tsx              # Login/Register
│   ├── CartDrawer.tsx             # Shopping cart
│   ├── CheckoutModal.tsx          # Checkout flow
│   ├── ContactForm.tsx            # Contact support
│   ├── CountdownTimer.tsx         # Flash sale timer
│   ├── FAQSection.tsx             # FAQ
│   ├── Filters.tsx                # Product filters
│   ├── FlashSale.tsx              # Flash sale section
│   ├── Header.tsx                 # Navigation header
│   ├── LoadingState.tsx           # Loading skeletons
│   ├── Newsletter.tsx             # Newsletter signup
│   ├── OrderTracking.tsx          # Order tracking with timeline
│   ├── ProductCard.tsx            # Product grid item
│   ├── ProductComparison.tsx      # Compare products
│   ├── ProductDetails.tsx         # Product modal with gallery
│   ├── ProductImageGallery.tsx    # Image gallery with zoom
│   ├── ProductVariants.tsx        # Color/size/material selection
│   ├── PromoSlider.tsx            # Banner carousel
│   ├── RecentlyViewed.tsx         # Browsing history
│   ├── RelatedProducts.tsx        # Recommendations
│   ├── SearchAutocomplete.tsx     # Smart search with suggestions
│   ├── Testimonials.tsx           # Customer reviews
│   ├── ThemeSwitcher.tsx          # Dark/light mode toggle
│   ├── UserProfile.tsx            # Account management
│   └── WishlistDrawer.tsx         # Saved products
│
├── data/
│   └── products.ts                # Product catalog with variants
│
├── utils/
│   ├── cartUtils.ts               # Cart logic
│   ├── exportData.ts              # CSV export utilities
│   ├── localStorage.ts            # Persistence utilities
│   └── recentlyViewed.ts          # View tracking
│
├── App.tsx                        # Main app
└── styles/
    └── globals.css                # Global styles
```

## 🎯 Demo Features

### Test Accounts
- **Admin**: `admin@shop.com` (any password) - Access analytics, export data, manage products
- **User**: Create any account via registration - Access profile, order history, tracking

### Test Coupons
- `SAVE10` - 10% off
- `SAVE20` - 20% off
- `FLAT50` - $50 off

### Test Cards
- Card Number: `1234 5678 9012 3456`
- Expiry: Any future date
- CVV: Any 3 digits

### Product Variants
- Wireless Headphones - Available in Black, White, Blue
- Running Shoes - Multiple sizes (US 7-11) and colors
- Denim Jacket - Sizes S, M, L, XL

## 🚀 Getting Started

This application is designed to run in a React environment with TypeScript support.

### Key Features to Try

1. **Search Autocomplete**: Start typing in search bar for instant suggestions
2. **Flash Sale**: Check out limited-time offers with countdown timer
3. **Product Gallery**: Click product images to zoom and view multiple angles
4. **Product Variants**: Select different colors, sizes, or materials
5. **Add to Cart**: Cart persists even after page refresh
6. **Apply Coupon**: Use test coupons at checkout
7. **Wishlist**: Save products - data persists across sessions
8. **Compare Products**: Add up to 4 products to compare side-by-side
9. **Dark Mode**: Toggle theme in top-right corner
10. **Order Tracking**: View detailed tracking timeline for orders
11. **Reviews**: Login and leave product reviews
12. **Admin Analytics**: Login as admin to view charts and export data

## 🔒 Security Features

- Secure form validation
- XSS protection
- Input sanitization
- Password strength requirements
- HTTPS recommended for production

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
- Large Desktop: > 1280px

## 🎨 Design Features

- Modern gradient backgrounds
- Smooth transitions and animations
- Hover effects on interactive elements
- Card-based layouts
- Consistent color scheme
- Professional typography

## 🔄 State Management & Persistence

- **Cart** - Persisted to localStorage, survives page refresh
- **Wishlist** - Persisted to localStorage
- **User Session** - Login state persisted to localStorage
- **Theme Preference** - Light/dark mode saved to localStorage
- **Recently Viewed** - Browsing history stored in localStorage
- **Search History** - Recent searches saved for autocomplete
- Product filtering and sorting in memory
- Product comparison state
- Real-time inventory tracking

## 📊 Performance Features

- Lazy loading components
- Optimized re-renders with useMemo
- Efficient list rendering with keys
- Image optimization
- Code splitting ready

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎉 New Features (Latest Update)

### Just Added:
- ✅ **Full Data Persistence** - Cart, wishlist, user session all saved
- ✅ **Order Tracking** - Visual timeline with delivery status
- ✅ **Product Image Gallery** - Multiple images with zoom
- ✅ **Search Autocomplete** - Smart suggestions and recent searches
- ✅ **Analytics Dashboard** - Interactive charts with Recharts
- ✅ **CSV Export** - Export products and orders data
- ✅ **Product Variants** - Color, size, material selection
- ✅ **Flash Sales** - Time-limited deals with countdown
- ✅ **Dark Mode** - Complete light/dark theme with persistence
- ✅ **Enhanced Admin Panel** - Analytics, export, bulk operations

## 📝 License

This project is created for demonstration purposes.

## 🤝 Contributing

This is a demo project showcasing modern ecommerce functionality.

## 📧 Support

For issues or questions, use the in-app contact form or FAQ section.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
