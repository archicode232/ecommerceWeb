import { ProductCard } from './ProductCard';
import type { Product } from '../data/products';

interface RelatedProductsProps {
  currentProduct: Product;
  allProducts: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onViewDetails: (productId: string) => void;
  wishlist: string[];
}

export function RelatedProducts({
  currentProduct,
  allProducts,
  onAddToCart,
  onToggleWishlist,
  onViewDetails,
  wishlist,
}: RelatedProductsProps) {
  // Get related products from the same category, excluding current product
  const relatedProducts = allProducts
    .filter(
      (p) => p.category === currentProduct.category && p.id !== currentProduct.id
    )
    .slice(0, 4);

  if (relatedProducts.length === 0) return null;

  return (
    <div className="mt-12">
      <h3 className="mb-6">You May Also Like</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            onViewDetails={onViewDetails}
            isInWishlist={wishlist.includes(product.id)}
          />
        ))}
      </div>
    </div>
  );
}
