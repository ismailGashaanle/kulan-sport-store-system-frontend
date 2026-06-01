// component/dashboards/InventoryManagerDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { 
  FaChartLine, FaBoxes, FaTruck, FaPlus, FaMinus,
  FaDollarSign, FaExclamationTriangle, FaCheckCircle, FaSearch
} from 'react-icons/fa';  // Changed from FaWarning to FaExclamationTriangle
import { motion } from 'framer-motion';
import axios from 'axios';
import { BASE_URL } from '../../utils/constatnt';
import toast from 'react-hot-toast';

const InventoryManagerDashboard = () => {
  const user = useSelector((store) => store?.user);
  const [inventoryData, setInventoryData] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [outOfStock, setOutOfStock] = useState([]);
  const [totalValue, setTotalValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [adjustQuantity, setAdjustQuantity] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchInventoryData();
  }, []);

  const fetchInventoryData = async () => {
    try {
      const [stockRes, lowStockRes, outStockRes, valuationRes] = await Promise.all([
        axios.get(`${BASE_URL}/api/v1/inventory/stock`, { withCredentials: true }),
        axios.get(`${BASE_URL}/api/v1/inventory/low-stock`, { withCredentials: true }),
        axios.get(`${BASE_URL}/api/v1/inventory/out-of-stock`, { withCredentials: true }),
        axios.get(`${BASE_URL}/api/v1/inventory/valuation`, { withCredentials: true })
      ]);

      setInventoryData(stockRes?.data?.data || []);
      setLowStock(lowStockRes?.data?.data || []);
      setOutOfStock(outStockRes?.data?.data || []);
      setTotalValue(valuationRes?.data?.totalInventoryValue || 0);
    } catch (err) {
      toast.error("Failed to fetch inventory data");
    } finally {
      setLoading(false);
    }
  };

  const handleAdjustStock = async (productCode, quantity) => {
    try {
      await axios.post(`${BASE_URL}/api/v1/inventory/adjust`, { productCode, quantity }, { withCredentials: true });
      toast.success("Stock adjusted successfully");
      fetchInventoryData();
      setSelectedProduct(null);
      setAdjustQuantity(0);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to adjust stock");
    }
  };

  const filteredInventory = inventoryData.filter(item =>
    item.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.productCode?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-2xl p-8 text-white mb-8 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Inventory Manager Dashboard</h1>
              <p className="text-white/80 mt-1">Monitor and manage your entire inventory system.</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <FaChartLine className="text-3xl" />
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="stat-card bg-gradient-to-br from-green-500 to-green-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Total Inventory Value</p>
                <p className="text-2xl font-bold">${totalValue.toLocaleString()}</p>
              </div>
              <FaDollarSign className="text-3xl text-white/70" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="stat-card bg-gradient-to-br from-yellow-500 to-yellow-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Low Stock Items</p>
                <p className="text-2xl font-bold">{lowStock.length}</p>
              </div>
              <FaExclamationTriangle className="text-3xl text-white/70" />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="stat-card bg-gradient-to-br from-red-500 to-red-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Out of Stock</p>
                <p className="text-2xl font-bold">{outOfStock.length}</p>
              </div>
              <FaCheckCircle className="text-3xl text-white/70" />
            </div>
          </motion.div>
        </div>

        {/* Alerts */}
        {(lowStock.length > 0 || outOfStock.length > 0) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            {lowStock.length > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg mb-3">
                <div className="flex items-center">
                  <FaExclamationTriangle className="text-yellow-500 mr-3" />
                  <div>
                    <p className="font-semibold text-yellow-700">Low Stock Alert</p>
                    <p className="text-sm text-yellow-600">{lowStock.length} products are running low on stock (less than 10 items)</p>
                  </div>
                </div>
              </div>
            )}
            {outOfStock.length > 0 && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                <div className="flex items-center">
                  <FaExclamationTriangle className="text-red-500 mr-3" />
                  <div>
                    <p className="font-semibold text-red-700">Out of Stock Alert</p>
                    <p className="text-sm text-red-600">{outOfStock.length} products are completely out of stock</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search inventory..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        {/* Inventory Table */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Product Code</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Product Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Current Stock</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Unit Price</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Total Value</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map((item) => (
                  <tr key={item._id} className="border-b hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm">{item.productCode}</td>
                    <td className="px-6 py-4 font-medium">{item.productName}</td>
                    <td className="px-6 py-4">
                      <span className={`font-semibold ${item.quantity < 10 ? "text-red-600" : "text-green-600"}`}>
                        {item.quantity}
                      </span>
                    </td>
                    <td className="px-6 py-4">${item.price}</td>
                    <td className="px-6 py-4 font-semibold">${(item.price * item.quantity).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.quantity === 0 ? "bg-red-100 text-red-600" :
                        item.quantity < 10 ? "bg-yellow-100 text-yellow-600" :
                        "bg-green-100 text-green-600"
                      }`}>
                        {item.quantity === 0 ? "Out of Stock" : item.quantity < 10 ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedProduct(item)}
                        className="bg-indigo-600 text-white px-4 py-1 rounded-lg text-sm hover:bg-indigo-700 transition"
                      >
                        Adjust Stock
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredInventory.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No inventory items found
            </div>
          )}
        </motion.div>
      </div>

      {/* Adjust Stock Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 w-full max-w-md"
          >
            <h2 className="text-2xl font-bold mb-2">Adjust Stock</h2>
            <p className="text-gray-600 mb-4">Product: <span className="font-semibold">{selectedProduct.productName}</span></p>
            <p className="text-gray-600 mb-6">Current Stock: <span className="font-bold text-lg">{selectedProduct.quantity}</span></p>
            
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setAdjustQuantity(prev => prev - 1)}
                className="bg-red-500 text-white p-3 rounded-lg hover:bg-red-600 transition"
              >
                <FaMinus />
              </button>
              <input
                type="number"
                value={adjustQuantity}
                onChange={(e) => setAdjustQuantity(parseInt(e.target.value) || 0)}
                className="flex-1 p-3 border border-gray-200 rounded-lg text-center text-xl font-semibold focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button
                onClick={() => setAdjustQuantity(prev => prev + 1)}
                className="bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition"
              >
                <FaPlus />
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleAdjustStock(selectedProduct.productCode, adjustQuantity)}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
              >
                Update Stock
              </button>
              <button
                onClick={() => {
                  setSelectedProduct(null);
                  setAdjustQuantity(0);
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default InventoryManagerDashboard;