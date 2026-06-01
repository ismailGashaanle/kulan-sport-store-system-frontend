// component/ProductDetails.jsx
import React, { useEffect } from 'react';
import { IoLogoUsd, IoArrowBack } from 'react-icons/io5';
import { FaShoppingCart, FaCheckCircle } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import UseCreateOrder from '../Hooks/CreateOrder';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const ProductDetails = () => {
  const productDetails = useSelector((store) => store?.productDeatilsSlice);
  const createNewOrder = UseCreateOrder();
  const navigate = useNavigate();
  const user = useSelector((store) => store?.user);

  useEffect(() => {
    if (!user) {
      toast.error("Please login to continue");
      navigate("/login", { replace: true });
    }
  }, [user, navigate]);

  // If no product details, show loading or redirect
  useEffect(() => {
    if (!productDetails && user) {
      // If no product details, go back to products
      const timer = setTimeout(() => {
        toast.error("Product not found");
        navigate("/products");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [productDetails, navigate, user]);

  if (!productDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary-Color mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }
    const result = await createNewOrder(productDetails._id);
    if (result) {
      toast.success("Item added to cart!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <button 
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-secondary-Color hover:text-primary-Color transition font-semibold"
        >
          <IoArrowBack /> Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <img 
              src={productDetails?.productImage || "https://via.placeholder.com/500"} 
              alt={productDetails?.productName}
              className="w-full h-[400px] object-cover rounded-xl"
            />
          </motion.div>

          {/* Details Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <span className="inline-block bg-accentColor/10 text-accentColor px-3 py-1 rounded-full text-sm font-semibold mb-3">
                {productDetails?.category || "General"}
              </span>
              <h1 className="text-3xl lg:text-4xl font-bold text-secondary-Color">
                {productDetails?.productName}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex items-center text-3xl font-bold text-green-600">
                <IoLogoUsd className="mr-1" /> {productDetails?.price}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                productDetails?.quantity > 0 ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
              }`}>
                {productDetails?.quantity > 0 ? `${productDetails?.quantity} items in stock` : "Out of stock"}
              </span>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-2">Product Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {productDetails?.description || "No description available for this product."}
              </p>
            </div>

            {productDetails?.Brand && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Brand</h3>
                <p className="text-gray-600">{productDetails?.Brand}</p>
              </div>
            )}

            {productDetails?.productCode && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Product Code</h3>
                <p className="text-gray-600 font-mono">{productDetails?.productCode}</p>
              </div>
            )}

            <button 
              onClick={handleAddToCart}
              disabled={productDetails?.quantity === 0}
              className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 text-white font-semibold text-lg transition-all duration-300 ${
                productDetails?.quantity > 0 
                  ? "bg-gradient-to-r from-secondary-Color to-primary-Color hover:shadow-lg transform hover:scale-[1.02]" 
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              <FaShoppingCart />
              {productDetails?.quantity > 0 ? "Add to Cart" : "Out of Stock"}
            </button>

            {productDetails?.quantity > 0 && (
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <FaCheckCircle />
                <span>Free shipping on orders over $50</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;