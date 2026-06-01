// src/component/admin/ReportsAnalytics.jsx
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { 
  FaFileExcel, FaFilePdf, FaChartLine, FaChartBar,
  FaChartPie, FaDownload, FaCalendar, FaUsers,
  FaBoxes, FaMoneyBill, FaShoppingCart, FaStar,
  FaPrint, FaFileAlt
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import axios from 'axios';
import { BASE_URL } from '../../utils/constatnt';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const ReportsAnalytics = () => {
  const user = useSelector((store) => store?.user);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });
  
  // Data states
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchAllData();
  }, [dateRange]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        axios.get(`${BASE_URL}/api/v1/admin/users`, { withCredentials: true }),
        axios.get(`${BASE_URL}/api/v1/stockKeeper/GetProducts`, { withCredentials: true }),
        axios.get(`${BASE_URL}/api/v1/orders/payment/paid`, { withCredentials: true })
      ]);
      
      setUsers(usersRes?.data?.data || []);
      setProducts(productsRes?.data?.data || []);
      setOrders(ordersRes?.data?.data || []);
    } catch (err) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  // Calculate summary statistics
  const totalRevenue = orders.reduce((sum, o) => sum + (o?.totalAmount || 0), 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const totalUsers = users.length;
  const totalProducts = products.length;
  const lowStockCount = products.filter(p => p.quantity < 10 && p.quantity > 0).length;
  const outOfStockCount = products.filter(p => p.quantity === 0).length;
  const completedOrders = orders.filter(o => o.status === 'delivered').length;
  const pendingPayments = orders.filter(o => o.paymentStatus === 'pending').length;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const blockedUsers = users.filter(u => u.status === 'block').length;

  // Export to Excel
  const exportToExcel = (data, filename, sheetName) => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, `${filename}.xlsx`);
    toast.success("Export completed!");
  };

  // Export to PDF
  const exportToPDF = (title, headers, data, filename) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text(title, 14, 22);
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 32);
    autoTable(doc, {
      head: [headers],
      body: data,
      startY: 40,
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [4, 34, 81], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [240, 240, 240] },
    });
    doc.save(`${filename}.pdf`);
    toast.success("PDF exported!");
  };

  // Export Handlers
  const exportUserReport = () => {
    const exportData = users.map(u => ({
      'Full Name': u.fullName,
      'Email': u.email,
      'Phone': u.phone,
      'Role': u.role,
      'Status': u.status || 'pending',
      'Gender': u.gender || 'N/A',
      'Date Joined': new Date(u.createdAt).toLocaleDateString()
    }));
    exportToExcel(exportData, 'user_report', 'Users');
  };

  const exportUserPDF = () => {
    const headers = ['Full Name', 'Email', 'Phone', 'Role', 'Status', 'Date Joined'];
    const data = users.map(u => [
      u.fullName, u.email, u.phone, u.role, u.status || 'pending',
      new Date(u.createdAt).toLocaleDateString()
    ]);
    exportToPDF('User Report', headers, data, 'user_report');
  };

  const exportFinancialReport = () => {
    const exportData = orders.map(o => ({
      'Order ID': o._id.slice(-8),
      'Customer': o?.customerId?.fullName || 'N/A',
      'Items': o?.items?.length || 0,
      'Total Amount': o.totalAmount,
      'Payment Status': o.paymentStatus,
      'Date': new Date(o.createdAt).toLocaleDateString()
    }));
    exportToExcel(exportData, 'financial_report', 'Orders');
  };

  const exportFinancialPDF = () => {
    const headers = ['Order ID', 'Customer', 'Items', 'Total Amount', 'Payment Status', 'Date'];
    const data = orders.map(o => [
      o._id.slice(-8), o?.customerId?.fullName || 'N/A', o?.items?.length || 0,
      `$${o.totalAmount?.toFixed(2)}`, o.paymentStatus, new Date(o.createdAt).toLocaleDateString()
    ]);
    exportToPDF('Financial Report', headers, data, 'financial_report');
  };

  const exportProductReport = () => {
    const exportData = products.map(p => ({
      'Product Name': p.productName,
      'Product Code': p.productCode,
      'Category': p.category || 'N/A',
      'Price': p.price,
      'Quantity': p.quantity,
      'Status': p.status
    }));
    exportToExcel(exportData, 'product_report', 'Products');
  };

  const exportProductPDF = () => {
    const headers = ['Product Name', 'Product Code', 'Category', 'Price', 'Quantity', 'Status'];
    const data = products.map(p => [
      p.productName, p.productCode, p.category || 'N/A', `$${p.price}`, p.quantity, p.status
    ]);
    exportToPDF('Product Report', headers, data, 'product_report');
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
          className="bg-gradient-to-r from-secondary-Color to-primary-Color rounded-2xl p-8 text-white mb-8 shadow-lg"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold">Reports & Analytics</h1>
              <p className="text-white/80 mt-1">Comprehensive reports and data visualization</p>
            </div>
            <div className="flex gap-3">
              <div className="bg-white/20 p-3 rounded-full">
                <FaChartLine className="text-3xl" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Date Range Filter */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <FaCalendar className="text-gray-400" />
              <span className="font-medium">Date Range:</span>
            </div>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
              className="p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
            />
            <span>to</span>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
              className="p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
            />
            <button
              onClick={fetchAllData}
              className="bg-secondary-Color text-white px-4 py-2 rounded-lg hover:bg-primary-Color transition"
            >
              Apply Filter
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 border-b flex-wrap">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 font-semibold transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'overview' 
                ? 'text-secondary-Color border-b-2 border-secondary-Color' 
                : 'text-gray-500 hover:text-secondary-Color'
            }`}
          >
            <FaChartLine /> Overview
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 font-semibold transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'users' 
                ? 'text-secondary-Color border-b-2 border-secondary-Color' 
                : 'text-gray-500 hover:text-secondary-Color'
            }`}
          >
            <FaUsers /> User Reports
          </button>
          <button
            onClick={() => setActiveTab('financial')}
            className={`px-6 py-3 font-semibold transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'financial' 
                ? 'text-secondary-Color border-b-2 border-secondary-Color' 
                : 'text-gray-500 hover:text-secondary-Color'
            }`}
          >
            <FaMoneyBill /> Financial Reports
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 font-semibold transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'products' 
                ? 'text-secondary-Color border-b-2 border-secondary-Color' 
                : 'text-gray-500 hover:text-secondary-Color'
            }`}
          >
            <FaBoxes /> Product Reports
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Total Revenue</p>
                <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Total Orders</p>
                <p className="text-3xl font-bold">{totalOrders}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Total Users</p>
                <p className="text-3xl font-bold">{totalUsers}</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Avg Order Value</p>
                <p className="text-3xl font-bold">${avgOrderValue.toFixed(2)}</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Active Users</p>
                <p className="text-3xl font-bold">{activeUsers}</p>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Blocked Users</p>
                <p className="text-3xl font-bold">{blockedUsers}</p>
              </div>
              <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Products</p>
                <p className="text-3xl font-bold">{totalProducts}</p>
              </div>
              <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Completed Orders</p>
                <p className="text-3xl font-bold">{completedOrders}</p>
              </div>
            </div>

            {/* Low Stock Alert */}
            {lowStockCount > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg mb-6">
                <div className="flex items-center">
                  <FaChartLine className="text-yellow-500 mr-3" />
                  <div>
                    <p className="font-semibold text-yellow-700">Low Stock Alert</p>
                    <p className="text-sm text-yellow-600">
                      {lowStockCount} product(s) are running low on stock (less than 10 items remaining)
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Out of Stock Alert */}
            {outOfStockCount > 0 && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-6">
                <div className="flex items-center">
                  <FaChartLine className="text-red-500 mr-3" />
                  <div>
                    <p className="font-semibold text-red-700">Out of Stock Alert</p>
                    <p className="text-sm text-red-600">
                      {outOfStockCount} product(s) are completely out of stock
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* User Reports Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center flex-wrap gap-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FaUsers className="text-secondary-Color" /> User Report
              </h2>
              <div className="flex gap-3">
                <button
                  onClick={exportUserReport}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600 transition"
                >
                  <FaFileExcel /> Export Excel
                </button>
                <button
                  onClick={exportUserPDF}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-600 transition"
                >
                  <FaFilePdf /> Export PDF
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left">Full Name</th>
                    <th className="px-6 py-3 text-left">Email</th>
                    <th className="px-6 py-3 text-left">Phone</th>
                    <th className="px-6 py-3 text-left">Role</th>
                    <th className="px-6 py-3 text-left">Status</th>
                    <th className="px-6 py-3 text-left">Date Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4">{u.fullName}</td>
                      <td className="px-6 py-4">{u.email}</td>
                      <td className="px-6 py-4">{u.phone}</td>
                      <td className="px-6 py-4 capitalize">{u.role}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          u.status === 'active' ? 'bg-green-100 text-green-600' : 
                          u.status === 'block' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                        }`}>
                          {u.status || 'pending'}
                        </span>
                      </td>
                      <td className="px-6 py-4">{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Financial Reports Tab */}
        {activeTab === 'financial' && (
          <>
            {/* Financial Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Total Revenue</p>
                <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Total Orders</p>
                <p className="text-3xl font-bold">{totalOrders}</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Avg Order Value</p>
                <p className="text-3xl font-bold">${avgOrderValue.toFixed(2)}</p>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Pending Payments</p>
                <p className="text-3xl font-bold">{pendingPayments}</p>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-6 border-b flex justify-between items-center flex-wrap gap-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaShoppingCart className="text-secondary-Color" /> Financial Transactions
                </h2>
                <div className="flex gap-3">
                  <button
                    onClick={exportFinancialReport}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600 transition"
                  >
                    <FaFileExcel /> Export Excel
                  </button>
                  <button
                    onClick={exportFinancialPDF}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-600 transition"
                  >
                    <FaFilePdf /> Export PDF
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left">Order ID</th>
                      <th className="px-6 py-3 text-left">Customer</th>
                      <th className="px-6 py-3 text-left">Items</th>
                      <th className="px-6 py-3 text-left">Amount</th>
                      <th className="px-6 py-3 text-left">Payment Status</th>
                      <th className="px-6 py-3 text-left">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id} className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono">#{order._id.slice(-8)}</td>
                        <td className="px-6 py-4">{order?.customerId?.fullName || 'N/A'}</td>
                        <td className="px-6 py-4">{order?.items?.length || 0}</td>
                        <td className="px-6 py-4 font-semibold text-green-600">${order.totalAmount?.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            order.paymentStatus === 'paid' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                          }`}>
                            {order.paymentStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Product Reports Tab */}
        {activeTab === 'products' && (
          <>
            {/* Product Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Total Products</p>
                <p className="text-3xl font-bold">{totalProducts}</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Low Stock Items</p>
                <p className="text-3xl font-bold">{lowStockCount}</p>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
                <p className="text-white/80">Out of Stock</p>
                <p className="text-3xl font-bold">{outOfStockCount}</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                <p className="text-white/80">In Stock Products</p>
                <p className="text-3xl font-bold">{totalProducts - outOfStockCount}</p>
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-6 border-b flex justify-between items-center flex-wrap gap-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaBoxes className="text-secondary-Color" /> Product Inventory
                </h2>
                <div className="flex gap-3">
                  <button
                    onClick={exportProductReport}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600 transition"
                  >
                    <FaFileExcel /> Export Excel
                  </button>
                  <button
                    onClick={exportProductPDF}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-600 transition"
                  >
                    <FaFilePdf /> Export PDF
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left">Product Name</th>
                      <th className="px-6 py-3 text-left">Code</th>
                      <th className="px-6 py-3 text-left">Category</th>
                      <th className="px-6 py-3 text-left">Price</th>
                      <th className="px-6 py-3 text-left">Quantity</th>
                      <th className="px-6 py-3 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id} className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium">{product.productName}</td>
                        <td className="px-6 py-4 font-mono text-sm">{product.productCode}</td>
                        <td className="px-6 py-4 capitalize">{product.category || 'N/A'}</td>
                        <td className="px-6 py-4 font-semibold text-green-600">${product.price}</td>
                        <td className="px-6 py-4">
                          <span className={product.quantity < 10 ? 'text-red-600 font-bold' : ''}>
                            {product.quantity}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            product.status === 'in_stock' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                          }`}>
                            {product.status === 'in_stock' ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ReportsAnalytics;