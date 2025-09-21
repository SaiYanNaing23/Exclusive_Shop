import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Share2, Minus, Plus } from 'lucide-react';

// This would eventually come from an API
const dummyProduct = {
  id: 'product-1',
  name: 'Modern Leather Sofa',
  description: 'A premium leather sofa with modern design, perfect for any living room. Features high-quality leather upholstery and sturdy wooden frame for long-lasting comfort and style.',
  price: 999.99,
  discountedPrice: 799.99,
  images: [
    'https://placehold.co/600x400?text=Product+Image+1',
    'https://placehold.co/600x400?text=Product+Image+2',
    'https://placehold.co/600x400?text=Product+Image+3',
  ],
  category: 'Furniture',
  rating: 4.5,
  reviewCount: 128,
  stock: 15,
  isNew: true,
  discount: 20,
};

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [product, setProduct] = useState(dummyProduct);
  
  // In a real app, you'd fetch the product data here
  useEffect(() => {
    console.log(`Fetching product with ID: ${productId}`);
    // Simulate API fetch
    setProduct(dummyProduct);
  }, [productId]);
  
  const handleQuantityChange = (value: number) => {
    const newQuantity = quantity + value;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };
  
  const handleAddToCart = () => {
    console.log(`Adding ${quantity} of ${product.id} to cart`);
    // This would call your cart management function
  };
  
  const handleAddToWishlist = () => {
    console.log(`Adding ${product.id} to wishlist`);
    // This would call your wishlist management function
  };
  
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row -mx-4">
          {/* Product Images */}
          <div className="lg:w-1/2 px-4 mb-8 lg:mb-0">
            <div className="mb-4">
              <img 
                src={product.images[activeImageIndex]} 
                alt={product.name}
                className="w-full rounded-lg"
              />
            </div>
            
            <div className="flex space-x-2">
              {product.images.map((image, index) => (
                <div 
                  key={index}
                  className={`cursor-pointer border-2 rounded-md ${index === activeImageIndex ? 'border-red-500' : 'border-transparent'}`}
                  onClick={() => setActiveImageIndex(index)}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} - view ${index + 1}`}
                    className="w-20 h-20 object-cover rounded"
                  />
                </div>
              ))}
            </div>
          </div>
          
          {/* Product Info */}
          <div className="lg:w-1/2 px-4">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            
            <div className="flex items-center mb-4">
              <div className="flex mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} 
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center">
                <span className="text-2xl font-bold text-red-500 mr-2">
                  ${product.discountedPrice.toFixed(2)}
                </span>
                {product.discountedPrice < product.price && (
                  <>
                    <span className="text-gray-500 line-through mr-2">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded">
                      {product.discount}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {product.stock > 0 
                  ? `In Stock (${product.stock} available)` 
                  : 'Out of Stock'}
              </p>
            </div>
            
            <div className="border-t border-gray-200 pt-6 mb-6">
              <p className="text-gray-700 mb-6">{product.description}</p>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center mb-4">
                <span className="text-gray-700 mr-3">Quantity:</span>
                <div className="flex items-center border rounded-md overflow-hidden">
                  <button 
                    onClick={() => handleQuantityChange(-1)} 
                    className="px-3 py-2 hover:bg-gray-100"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 border-l border-r">{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(1)} 
                    className="px-3 py-2 hover:bg-gray-100"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-red-500 text-white py-3 px-6 rounded-md hover:bg-red-600 transition-colors flex items-center justify-center"
                  disabled={product.stock <= 0}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </button>
                
                <button 
                  onClick={handleAddToWishlist}
                  className="bg-white border border-gray-300 p-3 rounded-md hover:bg-gray-100 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                </button>
                
                <button className="bg-white border border-gray-300 p-3 rounded-md hover:bg-gray-100 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="border-t border-gray-200 pt-6">
              <div className="text-sm text-gray-500">
                <div className="mb-2">
                  <span className="font-medium text-gray-700">Category:</span> {product.category}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Tags:</span> Modern, Furniture, Home
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
