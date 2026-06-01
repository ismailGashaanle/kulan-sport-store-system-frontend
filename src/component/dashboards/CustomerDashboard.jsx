// component/dashboards/CustomerDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  FaShoppingCart, FaReceipt, FaUser, FaBoxOpen, 
  FaHeart, FaTruck, FaClock, FaCheckCircle 
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import useFetchOrders from '../../Hooks/useFetchOrder';
import useReceipt from '../../Hooks/useReceipt';

const CustomerDashboard = () => {
  const user = useSelector((store) => store?.user);
  const orders = useSelector((store) => store?.create_Order || []);
  const receipts = useSelector((store) => store?.paymentpaid || []);
  const fetchOrders = useFetchOrders();
  const fetchReceipts = useReceipt();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchOrders(), fetchReceipts()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const stats = [
    { 
      title: "Total Orders", 
      value: orders.length, 
      icon: <FaBoxOpen className="text-3xl" />,
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50",
      text: "text-blue-600"
    },
    { 
      title: "Pending Payments", 
      value: orders.filter(o => o?.paymentStatus === "pending").length, 
      icon: <FaClock className="text-3xl" />,
      color: "from-yellow-500 to-yellow-600",
      bg: "bg-yellow-50",
      text: "text-yellow-600"
    },
    { 
      title: "Completed Orders", 
      value: receipts.length, 
      icon: <FaCheckCircle className="text-3xl" />,
      color: "from-green-500 to-green-600",
      bg: "bg-green-50",
      text: "text-green-600"
    },
    { 
      title: "Wishlist", 
      value: "0", 
      icon: <FaHeart className="text-3xl" />,
      color: "from-red-500 to-red-600",
      bg: "bg-red-50",
      text: "text-red-600"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary-Color"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-secondary-Color to-primary-Color rounded-2xl p-8 text-white mb-8 shadow-lg"
        >
          <div className="flex items-center gap-4">
            <img 
              src={user?.photoImage || "https://via.placeholder.com/80"} 
              className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
              alt={user?.fullName}
            />
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {user?.fullName?.split(" ")[0]}!</h1>
              <p className="text-white/80 mt-1">Manage your orders, track payments, and explore new products.</p>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="dashboard-card hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.title}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.bg} p-3 rounded-full`}>
                  <div className={stat.text}>{stat.icon}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link to="/products" className="dashboard-card flex items-center gap-4 hover:bg-secondary-Color/5">
            <div className="bg-secondary-Color/10 p-3 rounded-full">
              <FaShoppingCart className="text-2xl text-secondary-Color" />
            </div>
            <div>
              <h3 className="font-semibold">Continue Shopping</h3>
              <p className="text-sm text-gray-500">Explore new arrivals</p>
            </div>
          </Link>
          <Link to="/cart" className="dashboard-card flex items-center gap-4 hover:bg-accentColor/5">
            <div className="bg-accentColor/10 p-3 rounded-full">
              <FaTruck className="text-2xl text-accentColor" />
            </div>
            <div>
              <h3 className="font-semibold">View Cart</h3>
              <p className="text-sm text-gray-500">{orders.length} items in cart</p>
            </div>
          </Link>
          <Link to="/Receipt" className="dashboard-card flex items-center gap-4 hover:bg-green-500/5">
            <div className="bg-green-500/10 p-3 rounded-full">
              <FaReceipt className="text-2xl text-green-500" />
            </div>
            <div>
              <h3 className="font-semibold">Order History</h3>
              <p className="text-sm text-gray-500">{receipts.length} completed orders</p>
            </div>
          </Link>
        </div>

        {/* Recent Orders */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FaBoxOpen className="text-secondary-Color" />
            Recent Orders
          </h2>
          {orders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No orders yet. Start shopping!</p>
              <Link to="/products" className="btn-primary inline-block mt-4">Shop Now</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((order, idx) => (
                <div key={idx} className="border-b pb-3 hover:bg-gray-50 p-3 rounded-lg transition">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Order #{order?._id?.slice(-8)}</p>
                      <p className="text-sm text-gray-500">
                        {order?.items?.length} items • ${order?.totalAmount}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order?.paymentStatus === "paid" 
                          ? "bg-green-100 text-green-600" 
                          : "bg-yellow-100 text-yellow-600"
                      }`}>
                        {order?.paymentStatus === "paid" ? "✓ Paid" : "Pending"}
                      </span>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(order?.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {orders.length > 0 && (
            <Link to="/cart" className="mt-4 inline-block text-secondary-Color hover:underline font-semibold">
              View all orders →
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default CustomerDashboard;