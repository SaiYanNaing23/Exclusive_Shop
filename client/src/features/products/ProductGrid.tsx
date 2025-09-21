import { useState } from 'react';
import { Product } from '@/types/models/product';
import ProductCard from '@/components/product/ProductCard';

type Props = {
  title: string;
  products: Product[];
  loading?: boolean;
};

export default function ProductGrid({ title, products, loading = false }: Props) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  const handleAddToWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };
  
  const handleAddToCart = (productId: string) => {
    console.log(`Adding product ${productId} to cart`);
    // In the future, this would call a cart management function
  };

  return (
    <div className="w-full">
      {title && <h2 className="text-2xl font-bold mb-6">{title}</h2>}
      
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 aspect-square mb-2"></div>
              <div className="bg-gray-200 h-4 mb-2"></div>
              <div className="bg-gray-200 h-4 w-1/3"></div>
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard 
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              discountedPrice={product.discountedPrice}
              imageUrl={product.images[0]}
              rating={product.rating}
              isNew={product.isNew}
              discount={product.discount}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-gray-500">
          No products found.
        </div>
      )}
    </div>
  );
}
