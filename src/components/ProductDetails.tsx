import { useState } from 'react';
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ProductImageGallery } from './ProductImageGallery';
import { ProductVariants } from './ProductVariants';
import { Avatar, AvatarFallback } from './ui/avatar';
import type { Product } from '../data/products';
import type { Review } from '../data/products';


interface ProductDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  reviews: Review[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  isInWishlist: boolean;
  onAddReview: (productId: string, rating: number, comment: string) => void;
}

export function ProductDetails({
  isOpen,
  onClose,
  product,
  reviews,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  onAddReview,
}: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  if (!product) return null;

  const handleSubmitReview = () => {
    if (newComment.trim()) {
      onAddReview(product.id, newRating, newComment);
      setNewComment('');
      setNewRating(5);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Product Details</DialogTitle>
          <DialogDescription>
            View product information, reviews, and add to cart
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Image Gallery */}
          <div>
            <ProductImageGallery
              images={product.images || [product.image]}
              productName={product.name}
            />
            
            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center p-3 border rounded">
                <Truck className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="text-xs">Free Shipping</p>
              </div>
              <div className="text-center p-3 border rounded">
                <Shield className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="text-xs">Warranty</p>
              </div>
              <div className="text-center p-3 border rounded">
                <RotateCcw className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="text-xs">30-Day Return</p>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex gap-2 mb-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant={tag === 'sale' ? 'destructive' : 'default'}>
                  {tag}
                </Badge>
              ))}
            </div>

            <h2 className="mb-2">{product.name}</h2>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl text-blue-600">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">
                    ${product.originalPrice}
                  </span>
                  <Badge variant="destructive">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </Badge>
                </>
              )}
            </div>

            <p className="text-gray-600 mb-4">{product.description}</p>

            <div className="mb-4">
              <span className={product.stock > 10 ? 'text-green-600' : 'text-red-600'}>
                {product.stock > 10 ? 'In Stock' : `Only ${product.stock} left!`}
              </span>
            </div>

            <Separator className="my-4" />

            {/* Product Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-4">
                <ProductVariants
                  variants={product.variants}
                  selectedVariants={selectedVariants}
                  onVariantChange={(type, value) =>
                    setSelectedVariants({ ...selectedVariants, [type]: value })
                  }
                />
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-4">
              <span>Quantity:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                className="flex-1"
                size="lg"
                onClick={() => {
                  onAddToCart({ ...product, quantity } as any);
                  onClose();
                }}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => onToggleWishlist(product.id)}
              >
                <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <Separator className="my-6" />
        
        <div>
          <h3 className="mb-4">Customer Reviews</h3>

          {/* Add Review */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="mb-3">Write a Review</h4>
            
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 cursor-pointer ${
                    i < newRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  }`}
                  onClick={() => setNewRating(i + 1)}
                />
              ))}
            </div>
            
            <Textarea
              placeholder="Share your experience with this product..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="mb-3"
            />
            
            <Button onClick={handleSubmitReview}>Submit Review</Button>
          </div>

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((review) => (
                <div key={review.id} className="border-b pb-4">
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span>{review.userName}</span>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      
                      <div className="flex gap-1 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
