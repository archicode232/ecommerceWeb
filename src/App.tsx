import { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetails } from './components/ProductDetails';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Filters } from './components/Filters';
import { WishlistDrawer } from './components/WishlistDrawer';
import { UserProfile } from './components/UserProfile';
import { Newsletter } from './components/Newsletter';
import { RelatedProducts } from './components/RelatedProducts';
import { RecentlyViewed } from './components/RecentlyViewed';
import { ContactForm } from './components/ContactForm';
import { FAQSection } from './components/FAQSection';
import { Testimonials } from './components/Testimonials';
import { ProductGridSkeleton } from './components/LoadingState';
import { PromoSlider } from './components/PromoSlider';
import { ProductComparison } from './components/ProductComparison';
import { OrderTracking } from './components/OrderTracking';
import { SearchAutocomplete } from './components/SearchAutocomplete';
import { FlashSale } from './components/FlashSale';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { Button } from './components/ui/button';
import { products as initialProducts, categories, reviews as initialReviews, type Product, type Review } from './data/products';
import { calculateCartTotals, addToCart, removeFromCart, updateQuantity, applyCoupon, type CartItem } from './utils/cartUtils';
import { addToRecentlyViewed, getRecentlyViewed } from './utils/recentlyViewed';
import { saveCart, loadCart, saveWishlist, loadWishlist, saveUser, loadUser, clearUser, saveTheme, loadTheme } from './utils/localStorage';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';
import { Settings, HelpCircle, Mail, GitCompare } from 'lucide-react';

export default function App() {
  // State Management
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState('featured');
  const [showOnSale, setShowOnSale] = useState(false);
  const [showInStock, setShowInStock] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  
  // Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isFAQOpen, setIsFAQOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [trackingOrderId, setTrackingOrderId] = useState('');
  
  // User State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Theme
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  // Product & Review State
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [comparisonProducts, setComparisonProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Mock order history
  const [orders] = useState([
    { id: 'ORD001', date: '2025-10-10', status: 'delivered' as const, items: 3, total: 299.99 },
    { id: 'ORD002', date: '2025-10-05', status: 'shipped' as const, items: 1, total: 149.99 },
  ]);

  // Load persisted data on mount
  useEffect(() => {
    // Load cart
    const savedCart = loadCart();
    if (savedCart.length > 0) {
      setCartItems(savedCart);
    }

    // Load wishlist
    const savedWishlist = loadWishlist();
    if (savedWishlist.length > 0) {
      setWishlist(savedWishlist);
    }

    // Load user
    const savedUser = loadUser();
    if (savedUser && savedUser.isLoggedIn) {
      setIsLoggedIn(true);
      setUserName(savedUser.userName);
      setUserEmail(savedUser.userEmail);
      setIsAdmin(savedUser.isAdmin);
    }

    // Load theme
    const savedTheme = loadTheme();
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');

    // Load recently viewed
    setRecentlyViewedIds(getRecentlyViewed());
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  // Save wishlist whenever it changes
  useEffect(() => {
    saveWishlist(wishlist);
  }, [wishlist]);

  // Calculate cart totals
  const cart = calculateCartTotals(cartItems, couponDiscount);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Price range filter
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // On sale filter
    if (showOnSale) {
      filtered = filtered.filter((p) => p.tags.includes('sale'));
    }

    // In stock filter
    if (showInStock) {
      filtered = filtered.filter((p) => p.stock > 0);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.reverse();
        break;
    }

    return filtered;
  }, [products, searchQuery, selectedCategory, priceRange, sortBy, showOnSale, showInStock]);

  // Cart Operations
  const handleAddToCart = (product: Product) => {
    const newItem: CartItem = {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      stock: product.stock,
    };
    setCartItems(addToCart(cartItems, newItem));
    toast.success(`${product.name} added to cart`);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(removeFromCart(cartItems, productId));
    toast.info('Item removed from cart');
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems(updateQuantity(cartItems, productId, quantity));
  };

  // Wishlist Operations
  const handleToggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter((id) => id !== productId));
      toast.info('Removed from wishlist');
    } else {
      setWishlist([...wishlist, productId]);
      toast.success('Added to wishlist');
    }
  };

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  // Authentication
  const handleLogin = (email: string, password: string) => {
    const isAdminUser = email === 'admin@shop.com';
    setIsLoggedIn(true);
    setUserName(email.split('@')[0]);
    setUserEmail(email);
    setIsAdmin(isAdminUser);
    
    saveUser({
      isLoggedIn: true,
      userName: email.split('@')[0],
      userEmail: email,
      isAdmin: isAdminUser,
    });
    
    toast.success('Logged in successfully');
  };

  const handleRegister = (name: string, email: string, password: string) => {
    setIsLoggedIn(true);
    setUserName(name);
    setUserEmail(email);
    
    saveUser({
      isLoggedIn: true,
      userName: name,
      userEmail: email,
      isAdmin: false,
    });
    
    toast.success('Account created successfully');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setUserEmail('');
    setIsAdmin(false);
    clearUser();
    toast.info('Logged out successfully');
  };

  // Theme toggle
  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    saveTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    toast.success(`Switched to ${newTheme} mode`);
  };

  // Checkout
  const handleCheckout = () => {
    if (!isLoggedIn) {
      setIsAuthOpen(true);
      toast.error('Please login to continue');
      return;
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePlaceOrder = (orderData: any) => {
    // Update product stock
    const updatedProducts = products.map((product) => {
      const cartItem = cartItems.find((item) => item.productId === product.id);
      if (cartItem) {
        return {
          ...product,
          stock: product.stock - cartItem.quantity,
        };
      }
      return product;
    });
    setProducts(updatedProducts);
    setCartItems([]);
    setCouponDiscount(0);
    toast.success('Order placed successfully!');
  };

  const handleApplyCoupon = (code: string) => {
    const discount = applyCoupon(cart.subtotal, code);
    if (discount > 0) {
      setCouponDiscount(discount);
      toast.success(`Coupon applied! You saved $${discount.toFixed(2)}`);
    } else {
      toast.error('Invalid coupon code');
    }
  };

  // Reviews
  const handleAddReview = (productId: string, rating: number, comment: string) => {
    if (!isLoggedIn) {
      toast.error('Please login to leave a review');
      return;
    }

    const newReview: Review = {
      id: `r${reviews.length + 1}`,
      productId,
      userId: 'current-user',
      userName: userName || 'Guest',
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
    };

    setReviews([...reviews, newReview]);

    // Update product rating and review count
    const productReviews = [...reviews, newReview].filter((r) => r.productId === productId);
    const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;

    const updatedProducts = products.map((p) =>
      p.id === productId
        ? { ...p, rating: avgRating, reviews: productReviews.length }
        : p
    );
    setProducts(updatedProducts);

    toast.success('Review added successfully');
  };

  // Admin Operations
  const handleUpdateProduct = (product: Product) => {
    setProducts(products.map((p) => (p.id === product.id ? product : p)));
    toast.success('Product updated successfully');
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter((p) => p.id !== productId));
    toast.success('Product deleted successfully');
  };

  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: `${products.length + 1}`,
    };
    setProducts([...products, newProduct]);
    toast.success('Product added successfully');
  };

  const productReviews = selectedProduct
    ? reviews.filter((r) => r.productId === selectedProduct.id)
    : [];

  // Recently viewed products
  const recentlyViewedProducts = products.filter((p) =>
    recentlyViewedIds.includes(p.id)
  );

  // Handle view product details
  const handleViewDetails = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      addToRecentlyViewed(productId);
      setRecentlyViewedIds(getRecentlyViewed());
    }
  };

  // Comparison functions
  const handleAddToComparison = (product: Product) => {
    if (comparisonProducts.length >= 4) {
      toast.error('You can only compare up to 4 products');
      return;
    }
    if (comparisonProducts.find((p) => p.id === product.id)) {
      toast.info('Product already in comparison');
      return;
    }
    setComparisonProducts([...comparisonProducts, product]);
    toast.success('Product added to comparison');
  };

  const handleRemoveFromComparison = (productId: string) => {
    setComparisonProducts(comparisonProducts.filter((p) => p.id !== productId));
  };

  // Track order
  const handleTrackOrder = (orderId: string) => {
    setTrackingOrderId(orderId);
    setIsTrackingOpen(true);
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Toaster position="top-right" />
      
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
        onLoginClick={() => (isLoggedIn ? setIsProfileOpen(true) : setIsAuthOpen(true))}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isLoggedIn={isLoggedIn}
        userName={userName}
      />
      
      {/* Theme Switcher - Top Right */}
      <div className="fixed top-20 right-4 z-40">
        <ThemeSwitcher theme={theme} onToggle={handleThemeToggle} />
      </div>

      {/* Quick Action Buttons */}
      <div className="fixed right-4 bottom-4 flex flex-col gap-2 z-40">
        {comparisonProducts.length > 0 && (
          <Button
            size="icon"
            className="rounded-full h-12 w-12 shadow-lg relative"
            onClick={() => setIsComparisonOpen(true)}
          >
            <GitCompare className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
              {comparisonProducts.length}
            </span>
          </Button>
        )}
        <Button
          size="icon"
          className="rounded-full h-12 w-12 shadow-lg"
          onClick={() => setIsFAQOpen(true)}
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
        <Button
          size="icon"
          className="rounded-full h-12 w-12 shadow-lg"
          onClick={() => setIsContactOpen(true)}
        >
          <Mail className="h-5 w-5" />
        </Button>
      </div>

      <main className="container mx-auto px-4 py-8">
        {/* Promo Slider */}
        <PromoSlider />

        {/* Flash Sale */}
        <FlashSale
          products={products}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onViewDetails={handleViewDetails}
          wishlist={wishlist}
          onAddToComparison={handleAddToComparison}
        />

        {/* Admin Button */}
        {isAdmin && (
          <div className="my-6">
            <Button onClick={() => setIsAdminOpen(true)}>
              <Settings className="h-4 w-4 mr-2" />
              Admin Dashboard
            </Button>
          </div>
        )}

        {/* Products Section */}
        <div className="flex gap-6">
          <Filters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            categories={categories}
            showOnSale={showOnSale}
            onShowOnSaleChange={setShowOnSale}
            showInStock={showInStock}
            onShowInStockChange={setShowInStock}
          />

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="mb-1">
                  {selectedCategory === 'all'
                    ? 'All Products'
                    : categories.find((c) => c.id === selectedCategory)?.name}
                </h2>
                <p className="text-gray-600">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
                </p>
              </div>
            </div>

            {isLoading ? (
              <ProductGridSkeleton />
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-500 text-xl">No products found</p>
                <p className="text-gray-400 mt-2">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    onViewDetails={handleViewDetails}
                    isInWishlist={wishlist.includes(product.id)}
                    onAddToComparison={handleAddToComparison}
                  />
                ))}
              </div>
            )}

            {/* Related Products - shown when viewing product details */}
            {selectedProduct && (
              <RelatedProducts
                currentProduct={selectedProduct}
                allProducts={products}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onViewDetails={handleViewDetails}
                wishlist={wishlist}
              />
            )}

            {/* Recently Viewed */}
            {recentlyViewedProducts.length > 0 && (
              <RecentlyViewed
                products={recentlyViewedProducts.slice(0, 4)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onViewDetails={handleViewDetails}
                wishlist={wishlist}
              />
            )}
          </div>
        </div>

        {/* Testimonials */}
        <Testimonials />

        {/* Newsletter */}
        <Newsletter />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl mb-4">ShopHub</h3>
              <p className="text-gray-400">
                Your one-stop shop for quality products at great prices.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button onClick={() => setSelectedCategory('all')} className="hover:text-white">
                    All Products
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSelectedCategory('electronics')}
                    className="hover:text-white"
                  >
                    Electronics
                  </button>
                </li>
                <li>
                  <button onClick={() => setSelectedCategory('fashion')} className="hover:text-white">
                    Fashion
                  </button>
                </li>
                <li>
                  <button onClick={() => setSelectedCategory('home')} className="hover:text-white">
                    Home & Living
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Customer Service</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button onClick={() => setIsContactOpen(true)} className="hover:text-white">
                    Contact Us
                  </button>
                </li>
                <li>
                  <button onClick={() => setIsFAQOpen(true)} className="hover:text-white">
                    FAQ
                  </button>
                </li>
                <li className="hover:text-white cursor-pointer">Shipping Info</li>
                <li className="hover:text-white cursor-pointer">Returns</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer">About Us</li>
                <li className="hover:text-white cursor-pointer">Careers</li>
                <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer">Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ShopHub. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        subtotal={cart.subtotal}
        tax={cart.tax}
        shipping={cart.shipping}
        total={cart.total}
        discount={cart.discount}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        products={wishlistProducts}
        onRemove={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <ProductDetails
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
        reviews={productReviews}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isInWishlist={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onAddReview={handleAddReview}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        subtotal={cart.subtotal}
        tax={cart.tax}
        shipping={cart.shipping}
        total={cart.total}
        discount={cart.discount}
        onPlaceOrder={handlePlaceOrder}
        onApplyCoupon={handleApplyCoupon}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />

      {isAdmin && (
        <AdminDashboard
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          products={products}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
          onAddProduct={handleAddProduct}
        />
      )}

      <UserProfile
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        userName={userName}
        userEmail={userEmail}
        orders={orders}
        onLogout={handleLogout}
        onTrackOrder={handleTrackOrder}
      />

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      <FAQSection isOpen={isFAQOpen} onClose={() => setIsFAQOpen(false)} />

      <ProductComparison
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        products={comparisonProducts}
        onRemove={handleRemoveFromComparison}
        onAddToCart={handleAddToCart}
      />

      <OrderTracking
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
        orderId={trackingOrderId}
      />
    </div>
  );
}
