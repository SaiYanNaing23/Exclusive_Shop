import { useState, useEffect } from 'react';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  
  // Placeholder for future API call
  useEffect(() => {
    // In the future, you would fetch data here
    // For now, just a placeholder
    console.log("Home page loaded");
  }, []);

  return (
    <div className="flex flex-col gap-12 py-8">
      {/* Hero Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-4xl font-bold mb-4">Welcome to Exclusive</h2>
              <p className="text-xl mb-6">Your one-stop shop for the best products at the best prices.</p>
              <button className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600 transition">
                Shop Now
              </button>
            </div>
            <div className="md:w-1/2">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg">
                {/* Placeholder for hero image */}
                <div className="h-64 flex items-center justify-center bg-gray-200">
                  <span className="text-gray-500">Hero Image</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Browse Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books'].map((category) => (
              <div key={category} className="bg-gray-100 rounded-lg p-4 text-center hover:bg-gray-200 cursor-pointer">
                <div className="h-24 flex items-center justify-center mb-2">
                  {/* Placeholder for category icon */}
                </div>
                <h3 className="font-medium">{category}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="aspect-w-1 aspect-h-1 bg-gray-200">
                  {/* Placeholder for product image */}
                  <div className="h-64 flex items-center justify-center">
                    <span className="text-gray-500">Product Image</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium mb-2">Product Name</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-red-500 font-bold">$99.99</span>
                    <button className="bg-gray-100 hover:bg-gray-200 p-2 rounded-full">
                      {/* Add to cart icon would go here */}
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-500 text-white rounded-lg p-8">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-2/3 mb-6 md:mb-0">
                <h2 className="text-3xl font-bold mb-4">Special Offer</h2>
                <p className="text-xl mb-6">Save up to 50% on selected items this week!</p>
                <button className="bg-white text-red-500 px-6 py-3 rounded font-medium hover:bg-gray-100 transition">
                  View Offers
                </button>
              </div>
              <div className="md:w-1/3">
                {/* Placeholder for special offer image */}
                <div className="h-48 bg-red-400 rounded-lg flex items-center justify-center">
                  <span>Offer Image</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
