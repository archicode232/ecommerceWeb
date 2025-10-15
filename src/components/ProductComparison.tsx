import { X, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Separator } from './ui/separator';
import type { Product } from '../data/products';

interface ProductComparisonProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductComparison({
  isOpen,
  onClose,
  products,
  onRemove,
  onAddToCart,
}: ProductComparisonProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Compare Products</DialogTitle>
          <DialogDescription>
            Compare features, prices, and ratings side by side
          </DialogDescription>
        </DialogHeader>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No products to compare</p>
            <p className="text-sm text-gray-400 mt-2">
              Add products to comparison from the product cards
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left p-4 sticky left-0 bg-white">Feature</th>
                  {products.map((product) => (
                    <th key={product.id} className="p-4 min-w-[200px]">
                      <div className="relative">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="absolute -top-2 -right-2"
                          onClick={() => onRemove(product.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-32 object-cover rounded mb-2"
                        />
                        <p className="line-clamp-2">{product.name}</p>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-4 sticky left-0 bg-white">Price</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-4 text-center">
                      <span className="text-blue-600">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through ml-2">
                          ${product.originalPrice}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr className="border-t">
                  <td className="p-4 sticky left-0 bg-white">Rating</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-4 text-center">
                      ⭐ {product.rating} ({product.reviews} reviews)
                    </td>
                  ))}
                </tr>
                <tr className="border-t">
                  <td className="p-4 sticky left-0 bg-white">Availability</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-4 text-center">
                      {product.stock > 0 ? (
                        <span className="text-green-600 flex items-center justify-center gap-1">
                          <Check className="h-4 w-4" /> In Stock
                        </span>
                      ) : (
                        <span className="text-red-600">Out of Stock</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr className="border-t">
                  <td className="p-4 sticky left-0 bg-white">Description</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-4 text-center text-sm">
                      {product.description}
                    </td>
                  ))}
                </tr>
                <tr className="border-t">
                  <td className="p-4 sticky left-0 bg-white">Category</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-4 text-center capitalize">
                      {product.category}
                    </td>
                  ))}
                </tr>
                <tr className="border-t">
                  <td className="p-4 sticky left-0 bg-white"></td>
                  {products.map((product) => (
                    <td key={product.id} className="p-4">
                      <Button
                        className="w-full"
                        onClick={() => onAddToCart(product)}
                        disabled={product.stock === 0}
                      >
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
