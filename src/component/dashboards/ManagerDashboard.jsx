// component/dashboards/ManagerDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { 
  FaChartLine, FaUsers, FaBoxes, FaMoneyBill, 
  FaTrophy, FaCalendarAlt, FaStore, FaChartPie,
  FaEye, FaDownload, FaPrint
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import axios from 'axios';
import { BASE_URL } from '../../utils/constatnt';
import toast from 'react-hot-toast';

const ManagerDashboard = () => {
  const user = useSelector((store) => store?.user);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    avgOrderValue: 0,
    topProducts: [],
    recentActivities: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchManagerData();
  }, []);

  const fetchManagerData = async () => {
    try {
      const [ordersRes, productsRes, usersRes] = await Promise.all([
        axios.get(`${BASE_URL}/api/v1/orders/payment/paid`, { withCredentials: true }),
        axios.get(`${BASE_URL}/api/v1/stockKeeper/GetProducts`, { withCredentials: true }),
        axios.get(`${BASE_URL}/api/v1/admin/users`, { withCredentials: true })
      ]);

      const orders = ordersRes?.data?.data || [];
      const totalRevenue = orders.reduce((sum, o) => sum + (o?.totalAmount || 0), 0);
      const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;
      
      // Calculate top products
      const productSales = {};
      orders.forEach(order => {
        order?.items?.forEach(item => {
          const name = item?.productId?.productName;
          if (name) {
            productSales[name] = (productSales[name] || 0) + (item?.quantity || 0);
          }
        });
      });
      
      const topProducts = Object.entries(productSales)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, qty]) => ({ name, quantity: qty }));

      setStats({
        totalRevenue,
        totalOrders: orders.length,
        totalProducts: productsRes?.data?.count || 0,
        totalUsers: usersRes?.data?.count || 0,
        avgOrderValue,
        topProducts,
        recentActivities: orders.slice(0, 5)
      });
    } catch (err) {
      toast.error("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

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
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 text-white mb-8 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Manager Dashboard</h1>
              <p className="text-white/80 mt-1">Welcome, {user?.fullName?.split(" ")[0]}. Overview of store performance.</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <FaChartLine className="text-3xl" />
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="stat-card bg-gradient-to-br from-green-500 to-green-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Total Revenue</p>
                <p className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</p>
              </div>
              <FaMoneyBill className="text-3xl text-white/70" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="stat-card bg-gradient-to-br from-blue-500 to-blue-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Total Orders</p>
                <p className="text-2xl font-bold">{stats.totalOrders}</p>
              </div>
              <FaChartLine className="text-3xl text-white/70" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="stat-card bg-gradient-to-br from-purple-500 to-purple-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Avg Order Value</p>
                <p className="text-2xl font-bold">${stats.avgOrderValue.toFixed(2)}</p>
              </div>
              <FaChartPie className="text-3xl text-white/70" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="stat-card bg-gradient-to-br from-orange-500 to-orange-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Active Customers</p>
                <p className="text-2xl font-bold">{stats.totalUsers}</p>
              </div>
              <FaUsers className="text-3xl text-white/70" />
            </div>
          </motion.div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Products */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <FaTrophy className="text-yellow-500 text-2xl" />
              <h2 className="text-xl font-bold">Top Selling Products</h2>
            </div>
            {stats.topProducts.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No sales data available</p>
            ) : (
              <div className="space-y-4">
                {stats.topProducts.map((product, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        idx === 0 ? "bg-yellow-100 text-yellow-600" :
                        idx === 1 ? "bg-gray-100 text-gray-600" :
                        idx === 2 ? "bg-orange-100 text-orange-600" :
                        "bg-blue-100 text-blue-600"
                      }`}>
                        #{idx + 1}
                      </div>
                      <span className="font-medium">{product.name}</span>
                    </div>
                    <span className="font-semibold text-green-600">{product.quantity} sold</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Quick Stats */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-bold mb-4">Quick Stats</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FaStore className="text-secondary-Color" />
                  <span>Total Products</span>
                </div>
                <span className="font-bold text-lg">{stats.totalProducts}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FaUsers className="text-secondary-Color" />
                  <span>Total Users</span>
                </div>
                <span className="font-bold text-lg">{stats.totalUsers}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FaMoneyBill className="text-secondary-Color" />
                  <span>Revenue (All Time)</span>
                </div>
                <span className="font-bold text-green-600">${stats.totalRevenue.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Department Navigation */}
        <h2 className="text-2xl font-bold mb-4">Department Dashboards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { name: "Admin", icon: <FaUsers />, link: "/dashboard/admin", color: "from-blue-500 to-blue-600" },
            { name: "Inventory", icon: <FaBoxes />, link: "/dashboard/inventory", color: "from-green-500 to-green-600" },
            { name: "Storekeeper", icon: <FaStore />, link: "/dashboard/storekeeper", color: "from-purple-500 to-purple-600" },
            { name: "Sales", icon: <FaMoneyBill />, link: "/dashboard/sales", color: "from-orange-500 to-orange-600" }
          ].map((dept, idx) => (
            <motion.a
              key={idx}
              href={dept.link}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="dashboard-card flex items-center gap-4 hover:shadow-xl transition group"
            >
              <div className={`bg-gradient-to-br ${dept.color} w-12 h-12 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition`}>
                {dept.icon}
              </div>
              <div>
                <h3 className="font-semibold text-lg">{dept.name}</h3>
                <p className="text-sm text-gray-500">Go to {dept.name} Dashboard</p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Recent Activity */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FaCalendarAlt className="text-secondary-Color" />
            Recent Activity
          </h2>
          {stats.recentActivities.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No recent activity</p>
          ) : (
            <div className="space-y-3">
              {stats.recentActivities.map((activity, idx) => (
                <div key={idx} className="flex justify-between items-center border-b pb-3 hover:bg-gray-50 p-3 rounded-lg transition">
                  <div>
                    <p className="font-semibold">Order #{activity?._id?.slice(-8)}</p>
                    <p className="text-sm text-gray-500">Amount: ${activity?.totalAmount}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      activity?.paymentStatus === "paid" 
                        ? "bg-green-100 text-green-600" 
                        : "bg-yellow-100 text-yellow-600"
                    }`}>
                      {activity?.paymentStatus}
                    </span>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(activity?.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ManagerDashboard;