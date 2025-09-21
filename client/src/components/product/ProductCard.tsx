import { Heart } from 'lucide-react';

type ProductCardProps = {
  id: string;
  name: string;
  price: number;
  discountedPrice?: number;
  imageUrl: string;
  rating?: number;
  isNew?: boolean;
  discount?: number;
  onAddToCart?: (id: string) => void;
  onAddToWishlist?: (id: string) => void;
};

export default function ProductCard({
  id,
  name,
  price,
  discountedPrice,
  imageUrl,
  rating = 0,
  isNew = false,
  discount,
  onAddToCart,
  onAddToWishlist,
}: ProductCardProps) {
  const handleAddToCart = () => {
    if (onAddToCart) onAddToCart(id);
  };

  const handleAddToWishlist = () => {
    if (onAddToWishlist) onAddToWishlist(id);
  };

  return (
    <div className="group relative border border-gray-200 rounded-md overflow-hidden">
      {/* Product Image with badges */}
      <div className="relative aspect-square bg-gray-100">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://placehold.co/400x400?text=Product';
          }}
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
              NEW
            </span>
          )}
          {discount && discount > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              -{discount}%
            </span>
          )}
        </div>
        
        {/* Quick action buttons */}
        <div className="absolute top-3 right-3">
          <button
            onClick={handleAddToWishlist}
            className="bg-white rounded-full p-2 shadow hover:bg-gray-100"
          >
            <Heart className="w-4 h-4" />
          </button>
        </div>
        
        {/* Add to cart button - appears on hover */}
        <div className="absolute inset-x-0 bottom-0 h-12 bg-black bg-opacity-70 translate-y-full group-hover:translate-y-0 transition-transform duration-200 flex items-center justify-center">
          <button
            onClick={handleAddToCart}
            className="text-white text-sm font-medium"
          >
            Add to Cart
          </button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-medium text-gray-800 mb-1 truncate">{name}</h3>
        
        <div className="flex items-center gap-2">
          {discountedPrice ? (
            <>
              <span className="text-red-500 font-bold">${discountedPrice.toFixed(2)}</span>
              <span className="text-gray-500 line-through text-sm">${price.toFixed(2)}</span>
            </>
          ) : (
            <span className="font-bold">${price.toFixed(2)}</span>
          )}
        </div>
        
        {/* Rating Stars would go here */}
        {rating > 0 && (
          <div className="flex items-center mt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-sm ${i < rating ? "text-yellow-400" : "text-gray-300"}`}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-xs text-gray-500 ml-1">({rating.toFixed(1)})</span>
          </div>
        )}
      </div>
    </div>
  );
}
