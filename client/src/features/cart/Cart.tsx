import { useState } from 'react';
import type { CartItem } from '@/types/models/product';
import { Trash2, Plus, Minus } from 'lucide-react';

type CartProps = {
  cartItems: CartItem[];
  onUpdateQuantity?: (productId: string, quantity: number) => void;
  onRemoveItem?: (productId: string) => void;
};

export default function Cart({ 
  cartItems, 
  onUpdateQuantity,
  onRemoveItem 
}: CartProps) {
  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.product.discountedPrice || item.product.price;
    return sum + (price * item.quantity);
  }, 0);
  
  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    if (onUpdateQuantity) onUpdateQuantity(productId, newQuantity);
  };
  
  const handleRemoveItem = (productId: string) => {
    if (onRemoveItem) onRemoveItem(productId);
  };

  if (cartItems.length === 0) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <button className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600 transition">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Cart Items */}
      <div className="md:w-2/3 space-y-4">
        {cartItems.map(item => (
          <div key={item.productId} className="flex border border-gray-200 rounded-md p-4">
            {/* Product Image */}
            <div className="w-24 h-24 bg-gray-100 mr-4 flex-shrink-0">
              <img 
                src={item.product.images[0]} 
                alt={item.product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/200x200?text=Product';
                }}
              />
            </div>
            
            {/* Product Details */}
            <div className="flex-grow flex flex-col sm:flex-row justify-between">
              <div>
                <h3 className="font-medium mb-1">{item.product.name}</h3>
                <div className="text-sm text-gray-500 mb-2">Category: {item.product.category}</div>
                <div className="font-semibold text-red-500">
                  ${(item.product.discountedPrice || item.product.price).toFixed(2)}
                </div>
              </div>
              
              {/* Quantity controls */}
              <div className="mt-4 sm:mt-0 flex items-center">
                <div className="flex items-center border rounded-md overflow-hidden">
                  <button 
                    onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-1 border-l border-r">{item.quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <button 
                  onClick={() => handleRemoveItem(item.productId)}
                  className="ml-4 text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Order Summary */}
      <div className="md:w-1/3">
        <div className="border border-gray-200 rounded-md p-6">
          <h3 className="text-lg font-bold mb-4">Order Summary</h3>
          
          <div className="space-y-2 border-b border-gray-200 pb-4 mb-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
          </div>
          
          <div className="flex justify-between font-bold mb-6">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          
          <button className="w-full bg-red-500 text-white py-3 rounded-md hover:bg-red-600 transition">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
