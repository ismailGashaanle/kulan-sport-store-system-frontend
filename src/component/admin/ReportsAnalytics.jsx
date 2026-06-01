// src/component/admin/ReportsAnalytics.jsx (Fixed imports)
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { 
  FaFileExcel, FaFilePdf, FaChartLine,
  FaCalendar, FaUsers, FaBoxes, FaMoneyBill, 
  FaShoppingCart, FaTruck, FaExclamationTriangle, 
  FaSpinner, FaSync, FaEye, FaDownload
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
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [apiStatus, setApiStatus] = useState({});
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });
  
  // Data states
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [sales, setSales] = useState([]);
  const [receipts, setReceipts] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [outOfStock, setOutOfStock] = useState([]);
  const [inventoryValue, setInventoryValue] = useState(0);

  useEffect(() => {
    fetchAllData();
  }, [dateRange]);

  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    setApiStatus({});
    
    // Check if user is logged in and is admin
    if (!user) {
      setError("You must be logged in to view reports");
      setLoading(false);
      return;
    }
    
    if (user.role !== 'admin') {
      setError("Only administrators can access reports");
      setLoading(false);
      return;
    }
    
    // Define all API calls with individual error handling
    const apiCalls = [
      { name: 'users', url: `${BASE_URL}/api/v1/admin/users`, dataKey: 'data' },
      { name: 'products', url: `${BASE_URL}/api/v1/stockKeeper/GetProducts`, dataKey: 'data' },
      { name: 'orders', url: `${BASE_URL}/api/v1/orders/payment/paid`, dataKey: 'data' },
      { name: 'sales', url: `${BASE_URL}/api/v1/Get/All/Sales`, dataKey: 'data' },
      { name: 'receipts', url: `${BASE_URL}/api/v1/get/my/receipt`, dataKey: 'data' },
      { name: 'inventory', url: `${BASE_URL}/api/v1/inventory/stock`, dataKey: 'data' },
      { name: 'lowStock', url: `${BASE_URL}/api/v1/inventory/low-stock`, dataKey: 'data' },
      { name: 'outOfStock', url: `${BASE_URL}/api/v1/inventory/out-of-stock`, dataKey: 'data' },
      { name: 'valuation', url: `${BASE_URL}/api/v1/inventory/valuation`, dataKey: 'totalInventoryValue' }
    ];
    
    // Execute all API calls
    const results = {};
    for (const api of apiCalls) {
      try {
        console.log(`Fetching ${api.name} from:`, api.url);
        const response = await axios.get(api.url, { withCredentials: true, timeout: 10000 });
        
        if (api.dataKey === 'totalInventoryValue') {
          results[api.name] = response.data?.totalInventoryValue || 0;
        } else {
          results[api.name] = response.data?.data || [];
        }
        setApiStatus(prev => ({ ...prev, [api.name]: 'success' }));
      } catch (err) {
        console.error(`${api.name} API error:`, err.response?.status, err.response?.data);
        setApiStatus(prev => ({ ...prev, [api.name]: 'failed' }));
        results[api.name] = api.name === 'valuation' ? 0 : [];
      }
    }
    
    // Set states with results
    setUsers(results.users || []);
    setProducts(results.products || []);
    setOrders(results.orders || []);
    setSales(results.sales || []);
    setReceipts(results.receipts || []);
    setInventory(results.inventory || []);
    setLowStock(results.lowStock || []);
    setOutOfStock(results.outOfStock || []);
    setInventoryValue(results.valuation || 0);
    
    setLoading(false);
  };

  // Calculate summary statistics
  const totalRevenue = orders.reduce((sum, o) => sum + (o?.totalAmount || 0), 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const totalUsers = users.length;
  const totalProducts = products.length;
  const lowStockCount = lowStock.length;
  const outOfStockCount = outOfStock.length;
  const pendingPayments = orders.filter(o => o?.paymentStatus === 'pending').length;
  const activeUsers = users.filter(u => u?.status === 'active').length;
  const blockedUsers = users.filter(u => u?.status === 'block').length;
  const totalSales = sales.length;
  const totalSalesValue = sales.reduce((sum, s) => sum + (s?.totalAmount || 0), 0);
  const totalReceipts = receipts.length;
  const hasData = totalUsers > 0 || totalProducts > 0 || totalOrders > 0;

  // Export functions
  const exportToExcel = (data, filename, sheetName) => {
    if (!data || data.length === 0) {
      toast.error("No data to export");
      return;
    }
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, `${filename}.xlsx`);
    toast.success("Export completed!");
  };

  const exportToPDF = (title, headers, data, filename) => {
    if (!data || data.length === 0) {
      toast.error("No data to export");
      return;
    }
    const doc = new jsPDF({ orientation: 'landscape' });
    doc.setFontSize(20);
    doc.text(title, 14, 22);
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 32);
    doc.text(`Generated by: ${user?.fullName || 'Admin'}`, 14, 39);
    autoTable(doc, {
      head: [headers],
      body: data,
      startY: 45,
      styles: { fontSize: 7, cellPadding: 2 },
      headStyles: { fillColor: [4, 34, 81], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [240, 240, 240] },
    });
    doc.save(`${filename}.pdf`);
    toast.success("PDF exported!");
  };

  const exportUserReport = () => {
    const exportData = users.map(u => ({
      'Full Name': u.fullName,
      'Email': u.email,
      'Phone': u.phone,
      'Role': u.role,
      'Status': u.status || 'pending',
      'Date Joined': u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'
    }));
    exportToExcel(exportData, 'user_report', 'Users');
  };

  const exportUserPDF = () => {
    const headers = ['Full Name', 'Email', 'Phone', 'Role', 'Status', 'Date Joined'];
    const data = users.map(u => [
      u.fullName, u.email, u.phone, u.role, u.status || 'pending',
      u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'
    ]);
    exportToPDF('User Report', headers, data, 'user_report');
  };

  const exportFinancialReport = () => {
    const exportData = orders.map(o => ({
      'Order ID': o._id?.slice(-8) || 'N/A',
      'Customer': o?.customerId?.fullName || 'N/A',
      'Items': o?.items?.length || 0,
      'Total Amount': o.totalAmount || 0,
      'Payment Status': o.paymentStatus || 'N/A',
      'Date': o.createdAt ? new Date(o.createdAt).toLocaleDateString() : 'N/A'
    }));
    exportToExcel(exportData, 'financial_report', 'Orders');
  };

  const exportFinancialPDF = () => {
    const headers = ['Order ID', 'Customer', 'Items', 'Total Amount', 'Payment Status', 'Date'];
    const data = orders.map(o => [
      o._id?.slice(-8) || 'N/A', o?.customerId?.fullName || 'N/A', o?.items?.length || 0,
      `$${o.totalAmount?.toFixed(2) || '0'}`, o.paymentStatus || 'N/A',
      o.createdAt ? new Date(o.createdAt).toLocaleDateString() : 'N/A'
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
      'Status': p.status,
      'Value': (p.price || 0) * (p.quantity || 0)
    }));
    exportToExcel(exportData, 'product_report', 'Products');
  };

  const exportProductPDF = () => {
    const headers = ['Product Name', 'Code', 'Category', 'Price', 'Quantity', 'Status', 'Value'];
    const data = products.map(p => [
      p.productName, p.productCode, p.category || 'N/A',
      `$${p.price || 0}`, p.quantity || 0, p.status || 'N/A', `$${(p.price || 0) * (p.quantity || 0)}`
    ]);
    exportToPDF('Product Report', headers, data, 'product_report');
  };

  const exportSalesReport = () => {
    const exportData = sales.map(s => ({
      'Product Code': s.productCode,
      'Product Name': s.productName,
      'Quantity': s.quantity,
      'Price': s.price,
      'Total Amount': s.totalAmount,
      'Customer': s.customerName || 'Walk-in',
      'Payment Method': s.paymentMethod,
      'Date': s.createdAt ? new Date(s.createdAt).toLocaleDateString() : 'N/A'
    }));
    exportToExcel(exportData, 'sales_report', 'Sales');
  };

  const exportSalesPDF = () => {
    const headers = ['Product Code', 'Product Name', 'Quantity', 'Price', 'Total', 'Customer', 'Payment', 'Date'];
    const data = sales.map(s => [
      s.productCode, s.productName, s.quantity, `$${s.price || 0}`,
      `$${s.totalAmount || 0}`, s.customerName || 'Walk-in',
      s.paymentMethod, s.createdAt ? new Date(s.createdAt).toLocaleDateString() : 'N/A'
    ]);
    exportToPDF('Sales Report', headers, data, 'sales_report');
  };

  const exportInventoryReport = () => {
    const exportData = inventory.map(i => ({
      'Product Name': i.productName,
      'Product Code': i.productCode,
      'Category': i.category,
      'Price': i.price,
      'Quantity': i.quantity,
      'Total Value': (i.price || 0) * (i.quantity || 0),
      'Status': i.status
    }));
    exportToExcel(exportData, 'inventory_report', 'Inventory');
  };

  const exportInventoryPDF = () => {
    const headers = ['Product Name', 'Code', 'Category', 'Price', 'Quantity', 'Total Value', 'Status'];
    const data = inventory.map(i => [
      i.productName, i.productCode, i.category || 'N/A',
      `$${i.price || 0}`, i.quantity || 0, `$${(i.price || 0) * (i.quantity || 0)}`, i.status || 'N/A'
    ]);
    exportToPDF('Inventory Report', headers, data, 'inventory_report');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-secondary-Color mx-auto mb-4" />
          <p className="text-gray-600">Loading reports data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
          <FaExclamationTriangle className="text-5xl text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Error Loading Reports</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchAllData}
            className="bg-secondary-Color text-white px-6 py-2 rounded-lg hover:bg-primary-Color transition flex items-center gap-2 mx-auto"
          >
            <FaSync /> Retry
          </button>
        </div>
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
              <p className="text-white/80 mt-1">
                Logged in as: {user?.fullName} ({user?.role})
                {!hasData && " - No data available"}
              </p>
            </div>
            <button
              onClick={fetchAllData}
              className="bg-white/20 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white/30 transition"
            >
              <FaSync /> Refresh Data
            </button>
          </div>
        </motion.div>

        {/* API Status Summary */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <h3 className="font-semibold mb-2">API Status:</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(apiStatus).map(([api, status]) => (
              <span key={api} className={`px-2 py-1 rounded-full text-xs ${status === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {api}: {status === 'success' ? '✓' : '✗'}
              </span>
            ))}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 border-b flex-wrap">
          <button onClick={() => setActiveTab('overview')} className={`px-6 py-3 font-semibold transition-all ${activeTab === 'overview' ? 'text-secondary-Color border-b-2 border-secondary-Color' : 'text-gray-500'}`}>
            <FaChartLine className="inline mr-2" /> Overview
          </button>
          <button onClick={() => setActiveTab('users')} className={`px-6 py-3 font-semibold transition-all ${activeTab === 'users' ? 'text-secondary-Color border-b-2 border-secondary-Color' : 'text-gray-500'}`}>
            <FaUsers className="inline mr-2" /> Users ({users.length})
          </button>
          <button onClick={() => setActiveTab('financial')} className={`px-6 py-3 font-semibold transition-all ${activeTab === 'financial' ? 'text-secondary-Color border-b-2 border-secondary-Color' : 'text-gray-500'}`}>
            <FaMoneyBill className="inline mr-2" /> Financial ({orders.length})
          </button>
          <button onClick={() => setActiveTab('products')} className={`px-6 py-3 font-semibold transition-all ${activeTab === 'products' ? 'text-secondary-Color border-b-2 border-secondary-Color' : 'text-gray-500'}`}>
            <FaBoxes className="inline mr-2" /> Products ({products.length})
          </button>
          <button onClick={() => setActiveTab('sales')} className={`px-6 py-3 font-semibold transition-all ${activeTab === 'sales' ? 'text-secondary-Color border-b-2 border-secondary-Color' : 'text-gray-500'}`}>
            <FaShoppingCart className="inline mr-2" /> Sales ({sales.length})
          </button>
          <button onClick={() => setActiveTab('inventory')} className={`px-6 py-3 font-semibold transition-all ${activeTab === 'inventory' ? 'text-secondary-Color border-b-2 border-secondary-Color' : 'text-gray-500'}`}>
            <FaTruck className="inline mr-2" /> Inventory ({inventory.length})
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <p className="text-white/80">Total Revenue</p>
              <p className="text-2xl font-bold">${totalRevenue.toLocaleString()}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <p className="text-white/80">Total Orders</p>
              <p className="text-2xl font-bold">{totalOrders}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <p className="text-white/80">Total Users</p>
              <p className="text-2xl font-bold">{totalUsers}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
              <p className="text-white/80">Total Products</p>
              <p className="text-2xl font-bold">{totalProducts}</p>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-4 border-b flex justify-between">
              <h2 className="font-bold">User List</h2>
              <div className="flex gap-2">
                <button onClick={exportUserReport} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Excel</button>
                <button onClick={exportUserPDF} className="bg-red-500 text-white px-3 py-1 rounded text-sm">PDF</button>
              </div>
            </div>
            {users.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No users found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr><th className="p-3 text-left">Name</th><th className="p-3 text-left">Email</th><th className="p-3 text-left">Role</th><th className="p-3 text-left">Status</th></tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u._id} className="border-b">
                        <td className="p-3">{u.fullName}</td>
                        <td className="p-3">{u.email}</td>
                        <td className="p-3 capitalize">{u.role}</td>
                        <td className="p-3">{u.status || 'pending'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Financial Tab */}
        {activeTab === 'financial' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-4 border-b flex justify-between">
              <h2 className="font-bold">Orders</h2>
              <div className="flex gap-2">
                <button onClick={exportFinancialReport} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Excel</button>
                <button onClick={exportFinancialPDF} className="bg-red-500 text-white px-3 py-1 rounded text-sm">PDF</button>
              </div>
            </div>
            {orders.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No orders found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr><th className="p-3 text-left">Order ID</th><th className="p-3 text-left">Amount</th><th className="p-3 text-left">Status</th><th className="p-3 text-left">Date</th></tr>
                  </thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o._id} className="border-b">
                        <td className="p-3 font-mono">#{o._id?.slice(-8)}</td>
                        <td className="p-3">${o.totalAmount}</td>
                        <td className="p-3">{o.paymentStatus}</td>
                        <td className="p-3">{o.createdAt ? new Date(o.createdAt).toLocaleDateString() : 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-4 border-b flex justify-between">
              <h2 className="font-bold">Products</h2>
              <div className="flex gap-2">
                <button onClick={exportProductReport} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Excel</button>
                <button onClick={exportProductPDF} className="bg-red-500 text-white px-3 py-1 rounded text-sm">PDF</button>
              </div>
            </div>
            {products.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No products found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr><th className="p-3 text-left">Name</th><th className="p-3 text-left">Code</th><th className="p-3 text-left">Price</th><th className="p-3 text-left">Stock</th></tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p._id} className="border-b">
                        <td className="p-3">{p.productName}</td>
                        <td className="p-3">{p.productCode}</td>
                        <td className="p-3">${p.price}</td>
                        <td className="p-3">{p.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Sales Tab */}
        {activeTab === 'sales' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-4 border-b flex justify-between">
              <h2 className="font-bold">Sales</h2>
              <div className="flex gap-2">
                <button onClick={exportSalesReport} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Excel</button>
                <button onClick={exportSalesPDF} className="bg-red-500 text-white px-3 py-1 rounded text-sm">PDF</button>
              </div>
            </div>
            {sales.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No sales found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr><th className="p-3 text-left">Product</th><th className="p-3 text-left">Qty</th><th className="p-3 text-left">Total</th><th className="p-3 text-left">Date</th></tr>
                  </thead>
                  <tbody>
                    {sales.map(s => (
                      <tr key={s._id} className="border-b">
                        <td className="p-3">{s.productName}</td>
                        <td className="p-3">{s.quantity}</td>
                        <td className="p-3">${s.totalAmount}</td>
                        <td className="p-3">{s.createdAt ? new Date(s.createdAt).toLocaleDateString() : 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-4 border-b flex justify-between">
              <h2 className="font-bold">Inventory</h2>
              <div className="flex gap-2">
                <button onClick={exportInventoryReport} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Excel</button>
                <button onClick={exportInventoryPDF} className="bg-red-500 text-white px-3 py-1 rounded text-sm">PDF</button>
              </div>
            </div>
            {inventory.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No inventory found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr><th className="p-3 text-left">Product</th><th className="p-3 text-left">Stock</th><th className="p-3 text-left">Value</th><th className="p-3 text-left">Status</th></tr>
                  </thead>
                  <tbody>
                    {inventory.map(i => (
                      <tr key={i._id} className="border-b">
                        <td className="p-3">{i.productName}</td>
                        <td className="p-3">{i.quantity}</td>
                        <td className="p-3">${(i.price || 0) * (i.quantity || 0)}</td>
                        <td className="p-3">{i.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportsAnalytics;