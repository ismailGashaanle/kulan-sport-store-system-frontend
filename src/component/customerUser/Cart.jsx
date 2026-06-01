// component/customerUser/Cart.jsx
import React, { useEffect, useState, useCallback } from 'react';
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
  }, [user, navigate, fetchOrders]);

  const totalAmount = create_Order?.reduce((total, order) => {
    return total + (order?.totalAmount || 0);
  }, 0) || 0;

  const totalItems = create_Order?.reduce((total, order) => {
    return total + (order?.items?.length || 0);
  }, 0) || 0;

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
            className="btn-primary"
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
              {create_Order.map((order, orderIdx) => (
                order?.items?.map((item, itemIdx) => (
                  <motion.div 
                    key={item?._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="bg-white rounded-2xl shadow-md p-4 flex gap-4 relative group hover:shadow-lg transition"
                  >
                    <img 
                      className='w-24 h-24 object-cover rounded-lg' 
                      src={item?.productId?.productImage || "https://via.placeholder.com/100"} 
                      alt={item?.productId?.productName}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item?.productId?.productName}</h3>
                      <p className="text-gray-500 text-sm">Category: {item?.productId?.category}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-green-600 font-bold text-xl flex items-center">
                          <IoLogoUsd className="mr-1" />{item?.price}
                        </span>
                        <span className="text-gray-500">Qty: {item?.quantity}</span>
                      </div>
                    </div>
                    <button 
                      onClick={async () => {
                        await deleteCartOrder(order?._id);
                        fetchOrders();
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

          {/* Payment Section */}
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
                  <option value="cash">Cash</option>
                  <option value="mobile_money">Mobile Money</option>
                  <option value="zaad">Zaad</option>
                  <option value="edahab">E-Dahab</option>
                  <option value="card">Credit/Debit Card</option>
                </select>
              </div>
              
              <button
                onClick={async () => {
                  const order = create_Order[0];
                  if (order && paymentMethods[order._id]) {
                    const success = await payPayment(order._id, paymentMethods[order._id]);
                    if (success) {
                      await fetchOrders();
                    }
                  } else {
                    toast.error("Please select payment method");
                  }
                }}
                className="w-full bg-gradient-to-r from-secondary-Color to-primary-Color text-white bg-[var(--secondary-Color)] py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 font-semibold"
              >
                <GiPayMoney /> Proceed to Payment
              </button>
              
              <button
                onClick={async () => {
                  if (window.confirm("Are you sure you want to clear your entire cart?")) {
                    await ClearCart();
                    await fetchOrders();
                  }
                }}
                className="w-full mt-3 bg-red-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-red-600 transition"
              >
                <IoTrashBin /> Clear Cart
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;