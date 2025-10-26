import { useCart } from "../contexts/CartContext";
import { ShoppingCart, Star, Eye, Heart, Truck, X } from "lucide-react";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    setShowQuickView(true);
  };

  const closeQuickView = () => {
    setShowQuickView(false);
  };

  const toggleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const hasFreeShipping = product.price > 100;

  return (
    <>
      {/* Product Card */}
      <div
        className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl border border-gray-100 overflow-hidden transition-all duration-500 hover:-translate-y-2 relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Product Image Container */}
        <div className="relative overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />

          {/* Overlay Actions */}
        {/* <div className={`absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center space-x-2 ${isHovered ? 'opacity-100' : 'opacity-0'}`}> */}
        <div className={`absolute inset-0 bg-black/40 backdrop-blur transition-all duration-300 flex items-center justify-center space-x-2 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={handleQuickView}
              className="bg-white text-gray-700 opacity-50 p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 hover:scale-110"
            >
              <Eye className="w-5 h-5" />
            </button>
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 text-white p-3 opacity-50 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-blue-700 hover:scale-110 delay-75"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Button */}
          <button
            onClick={toggleLike}
            className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${isLiked
                ? 'bg-red-500 text-white shadow-lg scale-110'
                : 'bg-white text-gray-400 shadow-sm hover:bg-gray-50'
              }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium capitalize">
              {product.category}
            </span>
          </div>

          {/* Free Shipping Badge */}
          {hasFreeShipping && (
            <div className="absolute bottom-3 left-3">
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center">
                <Truck className="w-3 h-3 mr-1" />
                Free Shipping
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-6">
          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(product.rating?.rate || 0)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                    }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500 ml-2">
              ({product.rating?.count || 0})
            </span>
          </div>

          {/* Product Title */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors duration-300 min-h-[3rem]">
            {product.title}
          </h3>

          {/* Price Section */}
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-2xl font-bold text-blue-600">
              ${product.price}
            </span>
            {hasFreeShipping && (
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full font-medium">
                Free Shipping
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <span className={`flex items-center ${(product.rating?.count || 0) > 50 ? 'text-green-600' : 'text-orange-600'}`}>
              <div className={`w-2 h-2 rounded-full mr-2 ${(product.rating?.count || 0) > 50 ? 'bg-green-500' : 'bg-orange-500'}`}></div>
              {(product.rating?.count || 0) > 50 ? 'In Stock' : 'Low Stock'}
            </span>
            <span>{(product.rating?.count || 0)} sold</span>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
          >
            <ShoppingCart className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">Add to Cart</span>
          </button>
        </div>

        {/* Hover Border Effect */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-200 rounded-2xl pointer-events-none transition-all duration-300"></div>
      </div>

      {/* Quick View Modal with Blur Background */}
      {showQuickView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Blur Background */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur bg-opacity-50 backdrop-blur-sm transition-all duration-300"
            onClick={closeQuickView}
          />

          {/* Modal Content */}
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-95 hover:scale-100">
            {/* Close Button */}
            <button
              onClick={closeQuickView}
              className="absolute top-4 right-4 z-10 bg-white hover:bg-gray-100 text-gray-600 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:text-red-500"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-2 gap-8 p-8">
              {/* Product Image */}
              <div className="flex items-center justify-center bg-gray-50 rounded-2xl p-8">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-80 object-contain"
                />
              </div>

              {/* Product Details */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {product.title}
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${i < Math.floor(product.rating?.rate || 0)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                            }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-600 ml-2">
                      {product.rating?.rate} ({product.rating?.count} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-4 mb-4">
                    <span className="text-3xl font-bold text-blue-600">
                      ${product.price}
                    </span>
                    {hasFreeShipping && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                        <Truck className="w-4 h-4 mr-1" />
                        Free Shipping
                      </span>
                    )}
                  </div>

                  {/* Category */}
                  <div className="mb-4">
                    <span className="text-sm text-gray-500">Category: </span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Stock Info */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${(product.rating?.count || 0) > 50 ? 'bg-green-500' : 'bg-orange-500'}`} />
                    <span className="text-sm font-medium">
                      {(product.rating?.count || 0) > 50 ? 'In Stock' : 'Low Stock'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {product.rating?.count || 0} sold
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      addToCart(product);
                      closeQuickView();
                    }}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={closeQuickView}
                    className="px-6 border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}