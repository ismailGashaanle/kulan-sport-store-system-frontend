// // component/customerUser/Cart.jsx
// import React, { useEffect, useState, useCallback } from 'react';
// import { IoLogoUsd, IoTrashBin } from 'react-icons/io5';
// import { useDispatch, useSelector } from 'react-redux';
// import useFetchOrders from '../../Hooks/useFetchOrder';
// import { useNavigate } from 'react-router-dom';
// import { GiPayMoney } from 'react-icons/gi';
// import useDeleteOrderCart from '../../Hooks/useDeleteOrderCart';
// import { MdDelete, MdShoppingCart } from 'react-icons/md';
// import usePay from '../../Hooks/usePay';
// import useClearCancelAllOrder from '../../Hooks/useClearCancelAllOrder';
// import { motion, AnimatePresence } from 'framer-motion';
// import toast from 'react-hot-toast';

// const Cart = () => {
//   const create_Order = useSelector((store) => store?.create_Order);
//   const [paymentMethods, setPaymentMethods] = useState({});
//   const fetchOrders = useFetchOrders();
//   const user = useSelector((store) => store?.user);
//   const navigate = useNavigate();
//   const deleteCartOrder = useDeleteOrderCart();
//   const payPayment = usePay();
//   const ClearCart = useClearCancelAllOrder();

//   useEffect(() => {
//     if (!user) {
//       navigate("/login", { replace: true });
//       return;
//     }
//     fetchOrders();
//   }, [user, navigate, fetchOrders]);

//   const totalAmount = create_Order?.reduce((total, order) => {
//     return total + (order?.totalAmount || 0);
//   }, 0) || 0;

//   const totalItems = create_Order?.reduce((total, order) => {
//     return total + (order?.items?.length || 0);
//   }, 0) || 0;

//   if (!create_Order || create_Order.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <motion.div 
//           initial={{ scale: 0.9, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           className="text-center max-w-md mx-auto p-8"
//         >
//           <div className="bg-gray-100 p-6 rounded-full inline-flex mb-4">
//             <MdShoppingCart className="text-6xl text-gray-400" />
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
//           <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
//           <button 
//             onClick={() => navigate("/products")}
//             className="btn-primary"
//           >
//             Start Shopping
//           </button>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="container mx-auto px-4">
//         <h1 className="text-3xl font-bold text-secondary-Color mb-6">Shopping Cart ({totalItems} items)</h1>
        
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Cart Items */}
//           <div className="lg:col-span-2 space-y-4">
//             <AnimatePresence>
//               {create_Order.map((order, orderIdx) => (
//                 order?.items?.map((item, itemIdx) => (
//                   <motion.div 
//                     key={item?._id}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, x: -100 }}
//                     className="bg-white rounded-2xl shadow-md p-4 flex gap-4 relative group hover:shadow-lg transition"
//                   >
//                     <img 
//                       className='w-24 h-24 object-cover rounded-lg' 
//                       src={item?.productId?.productImage || "https://via.placeholder.com/100"} 
//                       alt={item?.productId?.productName}
//                     />
//                     <div className="flex-1">
//                       <h3 className="font-semibold text-lg">{item?.productId?.productName}</h3>
//                       <p className="text-gray-500 text-sm">Category: {item?.productId?.category}</p>
//                       <div className="flex items-center gap-4 mt-2">
//                         <span className="text-green-600 font-bold text-xl flex items-center">
//                           <IoLogoUsd className="mr-1" />{item?.price}
//                         </span>
//                         <span className="text-gray-500">Qty: {item?.quantity}</span>
//                       </div>
//                     </div>
//                     <button 
//                       onClick={async () => {
//                         await deleteCartOrder(order?._id);
//                         fetchOrders();
//                       }}
//                       className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition p-2 opacity-0 group-hover:opacity-100"
//                     >
//                       <MdDelete size={20} />
//                     </button>
//                   </motion.div>
//                 ))
//               ))}
//             </AnimatePresence>
//           </div>

//           {/* Payment Section */}
//           <div className="lg:col-span-1">
//             <motion.div 
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-white rounded-2xl shadow-md p-6 sticky top-24"
//             >
//               <h2 className="text-xl font-bold mb-4">Order Summary</h2>
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Subtotal ({totalItems} items)</span>
//                   <span className="font-semibold">${totalAmount.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Shipping</span>
//                   <span className="text-green-600">Free</span>
//                 </div>
//                 <div className="border-t pt-3 mt-3">
//                   <div className="flex justify-between">
//                     <span className="text-lg font-bold">Total</span>
//                     <span className="text-2xl font-bold text-green-600">${totalAmount.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="mb-4">
//                 <label className="block text-sm font-medium mb-2">Payment Method</label>
//                 <select
//                   className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
//                   onChange={(e) => {
//                     const order = create_Order[0];
//                     if (order) {
//                       setPaymentMethods({ [order._id]: e.target.value });
//                     }
//                   }}
//                 >
//                   <option value="">Select Payment Method</option>
//                   <option value="cash">Cash</option>
//                   <option value="mobile_money">Mobile Money</option>
//                   <option value="zaad">Zaad</option>
//                   <option value="edahab">E-Dahab</option>
//                   <option value="card">Credit/Debit Card</option>
//                 </select>
//               </div>
              
//               <button
//                 onClick={async () => {
//                   const order = create_Order[0];
//                   if (order && paymentMethods[order._id]) {
//                     const success = await payPayment(order._id, paymentMethods[order._id]);
//                     if (success) {
//                       await fetchOrders();
//                     }
//                   } else {
//                     toast.error("Please select payment method");
//                   }
//                 }}
//                 className="w-full bg-gradient-to-r from-secondary-Color to-primary-Color text-white bg-[var(--secondary-Color)] py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 font-semibold"
//               >
//                 <GiPayMoney /> Proceed to Payment
//               </button>
              
//               <button
//                 onClick={async () => {
//                   if (window.confirm("Are you sure you want to clear your entire cart?")) {
//                     await ClearCart();
//                     await fetchOrders();
//                   }
//                 }}
//                 className="w-full mt-3 bg-red-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-red-600 transition"
//               >
//                 <IoTrashBin /> Clear Cart
//               </button>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cart;



// component/customerUser/Cart.jsx
import React, { useEffect, useState } from 'react';
import { IoLogoUsd, IoTrashBin } from 'react-icons/io5';
import { useDispatch, useSelector } from 'react-redux';
import useFetchOrders from '../../Hooks/useFetchOrder';
import { useNavigate } from 'react-router-dom';
import { GiPayMoney } from 'react-icons/gi';
import useDeleteOrderCart from '../../Hooks/useDeleteOrderCart';
import { MdDelete, MdShoppingCart } from 'react-icons/md';
import usePay from '../../Hooks/usePay';
import useClearCancelAllOrder from '../../Hooks/useClearCancelAllOrder';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Cart = () => {
  const create_Order = useSelector((store) => store?.create_Order);
  const [paymentMethods, setPaymentMethods] = useState({});
  const [loading, setLoading] = useState(false);
  const [showDeliveryForm, setShowDeliveryForm] = useState(false);
  const [deliveryInfo, setDeliveryInfo] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    country: '',
    deliveryDate: ''
  });
  
  const fetchOrders = useFetchOrders();
  const user = useSelector((store) => store?.user);
  const navigate = useNavigate();
  const deleteCartOrder = useDeleteOrderCart();
  const payPayment = usePay();
  const ClearCart = useClearCancelAllOrder();

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    fetchOrders();
    // Pre-fill delivery info from user profile
    if (user) {
      setDeliveryInfo(prev => ({
        ...prev,
        fullName: user?.fullName || '',
        phone: user?.phone || ''
      }));
    }
  }, [user, navigate, fetchOrders]);

  // Calculate totals
  const totalAmount = create_Order?.reduce((total, order) => {
    return total + (order?.totalAmount || 0);
  }, 0) || 0;

  const totalItems = create_Order?.reduce((total, order) => {
    return total + (order?.items?.length || 0);
  }, 0) || 0;

  // Helper functions for safe data access
  const getProductName = (item) => {
    if (item?.productId?.productName) return item.productId.productName;
    if (item?.productName) return item.productName;
    return "Product";
  };

  const getProductImage = (item) => {
    if (item?.productId?.productImage) return item.productId.productImage;
    return "https://via.placeholder.com/100";
  };

  const getProductCategory = (item) => {
    if (item?.productId?.category) return item.productId.category;
    return "General";
  };

  const handleDeliverySubmit = async (e) => {
    e.preventDefault();
    
    // Validate delivery info
    if (!deliveryInfo.fullName) {
      toast.error("Please enter your full name");
      return;
    }
    if (!deliveryInfo.phone) {
      toast.error("Please enter your phone number");
      return;
    }
    if (!deliveryInfo.street) {
      toast.error("Please enter your street address");
      return;
    }
    if (!deliveryInfo.city) {
      toast.error("Please enter your city");
      return;
    }
    if (!deliveryInfo.country) {
      toast.error("Please enter your country");
      return;
    }
    if (!deliveryInfo.deliveryDate) {
      toast.error("Please select delivery date");
      return;
    }
    
    // Proceed to payment
    setShowDeliveryForm(false);
    setShowPayment(true);
  };

  const [showPayment, setShowPayment] = useState(false);

  const handleProceedToPayment = () => {
    setShowDeliveryForm(true);
  };

  if (!create_Order || create_Order.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md mx-auto p-8"
        >
          <div className="bg-gray-100 p-6 rounded-full inline-flex mb-4">
            <MdShoppingCart className="text-6xl text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
          <button 
            onClick={() => navigate("/products")}
            className="bg-gradient-to-r from-secondary-Color to-primary-Color bg-[var(--seconary-Color)] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
          >
            Start Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-secondary-Color mb-6">Shopping Cart ({totalItems} items)</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {create_Order.map((order) => (
                order?.items?.map((item, itemIdx) => (
                  <motion.div 
                    key={item?._id || itemIdx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="bg-white rounded-2xl shadow-md p-4 flex gap-4 relative group hover:shadow-lg transition"
                  >
                    <img 
                      className='w-24 h-24 object-cover rounded-lg' 
                      src={getProductImage(item)} 
                      alt={getProductName(item)}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{getProductName(item)}</h3>
                      <p className="text-gray-500 text-sm">Category: {getProductCategory(item)}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-green-600 font-bold text-xl flex items-center">
                          <IoLogoUsd className="mr-1" />{item?.price || 0}
                        </span>
                        <span className="text-gray-500">Qty: {item?.quantity || 1}</span>
                      </div>
                    </div>
                    <button 
                      onClick={async () => {
                        await deleteCartOrder(order?._id);
                        await fetchOrders();
                      }}
                      className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition p-2 opacity-0 group-hover:opacity-100"
                    >
                      <MdDelete size={20} />
                    </button>
                  </motion.div>
                ))
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary - Always visible */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-md p-6 sticky top-24"
            >
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({totalItems} items)</span>
                  <span className="font-semibold">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-2xl font-bold text-green-600">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {!showDeliveryForm && !showPayment && (
                <button
                  onClick={handleProceedToPayment}
                  className="w-full  bg-[var(--secondary-Color)] text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 font-semibold"
                >
                  Proceed to Checkout
                </button>
              )}

              <button
                onClick={async () => {
                  if (window.confirm("Are you sure you want to clear your entire cart?")) {
                    await ClearCart();
                    await fetchOrders();
                    toast.success("Cart cleared successfully");
                  }
                }}
                className="w-full mt-3 bg-red-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-red-600 transition"
              >
                <IoTrashBin /> Clear Cart
              </button>
            </motion.div>
          </div>
        </div>

        {/* Delivery Information Modal */}
        <AnimatePresence>
          {showDeliveryForm && (
            <div className="fixed inset-0 bg-gray-300 bg-opacity-50 flex items-center justify-center z-50 p-4">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-secondary-Color">Delivery Information</h2>
                  <button
                    onClick={() => setShowDeliveryForm(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
                
                <form onSubmit={handleDeliverySubmit}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        value={deliveryInfo.fullName}
                        onChange={(e) => setDeliveryInfo({...deliveryInfo, fullName: e.target.value})}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        value={deliveryInfo.phone}
                        onChange={(e) => setDeliveryInfo({...deliveryInfo, phone: e.target.value})}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                      <input
                        type="text"
                        value={deliveryInfo.street}
                        onChange={(e) => setDeliveryInfo({...deliveryInfo, street: e.target.value})}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                        placeholder="Enter your street address"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                        <input
                          type="text"
                          value={deliveryInfo.city}
                          onChange={(e) => setDeliveryInfo({...deliveryInfo, city: e.target.value})}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                          placeholder="City"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                        <input
                          type="text"
                          value={deliveryInfo.country}
                          onChange={(e) => setDeliveryInfo({...deliveryInfo, country: e.target.value})}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                          placeholder="Country"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Date *</label>
                      <input
                        type="date"
                        value={deliveryInfo.deliveryDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDeliveryInfo({...deliveryInfo, deliveryDate: e.target.value})}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-3 mt-6">
                    <button type="submit" className="flex-1 bg-gradient-to-r from-secondary-Color to-primary-Color text-white bg-[var(--secondary-Color)] py-3 rounded-xl font-semibold">
                      Continue to Payment
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowDeliveryForm(false)}
                      className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Payment Modal */}
        <AnimatePresence>
          {showPayment && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-secondary-Color">Payment</h2>
                  <button
                    onClick={() => setShowPayment(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Delivery to:</p>
                  <p className="font-semibold">{deliveryInfo.fullName}</p>
                  <p className="text-sm">{deliveryInfo.street}, {deliveryInfo.city}, {deliveryInfo.country}</p>
                  <p className="text-sm">Tel: {deliveryInfo.phone}</p>
                  <p className="text-sm">Delivery Date: {new Date(deliveryInfo.deliveryDate).toLocaleDateString()}</p>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Payment Method</label>
                  <select
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                    onChange={(e) => {
                      const order = create_Order[0];
                      if (order) {
                        setPaymentMethods({ [order._id]: e.target.value });
                      }
                    }}
                  >
                    <option value="">Select Payment Method</option>
                    <option value="cash">Cash on Delivery</option>
                    <option value="mobile_money">Mobile Money</option>
                    <option value="zaad">Zaad</option>
                    <option value="edahab">E-Dahab</option>
                    <option value="card">Credit/Debit Card</option>
                  </select>
                </div>
                
                <div className="mb-4 p-3 bg-green-50 rounded-lg">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total Amount:</span>
                    <span className="text-2xl font-bold text-green-600">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
                
                <button
                  onClick={async () => {
                    const order = create_Order[0];
                    if (!order) {
                      toast.error("No order found");
                      return;
                    }
                    if (!paymentMethods[order._id]) {
                      toast.error("Please select a payment method");
                      return;
                    }
                    setLoading(true);
                    const success = await payPayment(order._id, paymentMethods[order._id]);
                    if (success) {
                      await fetchOrders();
                      toast.success("Payment completed successfully!");
                      setShowPayment(false);
                      setShowDeliveryForm(false);
                      navigate("/Receipt");
                    }
                    setLoading(false);
                  }}
                  disabled={loading}
                  className="w-full   bg-[var(--secondary-Color)] text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 font-semibold disabled:opacity-50"
                >
                  <GiPayMoney /> {loading ? "Processing..." : "Confirm Payment"}
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Cart;