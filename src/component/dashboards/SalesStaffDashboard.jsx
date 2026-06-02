// // component/dashboards/SalesStaffDashboard.jsx
// import React, { useState, useEffect, useRef } from 'react';
// import { useSelector } from 'react-redux';
// import { motion, AnimatePresence } from 'framer-motion';
// import axios from 'axios';
// import { BASE_URL } from '../../utils/constatnt';
// import toast from 'react-hot-toast';
// import { 
//   FaCashRegister, FaChartBar, FaShoppingBag,
//   FaSearch, FaPlus, FaPrint, FaDownload,
//   FaTimes, FaSave, FaUndo
// } from 'react-icons/fa';
// import { useReactToPrint } from 'react-to-print';

// const SalesStaffDashboard = () => {
//   const user = useSelector((store) => store?.user);
//   const [sales, setSales] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showSaleModal, setShowSaleModal] = useState(false);
//   const [showReceiptModal, setShowReceiptModal] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [currentSale, setCurrentSale] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [dateFilter, setDateFilter] = useState('all');
//   const receiptRef = useRef();

//   const [saleData, setSaleData] = useState({
//     productCode: '',
//     quantity: 1,
//     customerName: '',
//     customerPhone: '',
//     paymentMethod: 'cash'
//   });

//   useEffect(() => {
//     fetchSales();
//   }, []);

//   const fetchSales = async () => {
//     try {
//       const res = await axios.get(`${BASE_URL}/api/v1/Get/All/Sales`, { withCredentials: true });
//       setSales(res?.data?.data || []);
//     } catch (err) {
//       console.error("Fetch sales error:", err);
//       toast.error("Failed to fetch sales data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearchProduct = async () => {
//     if (!saleData.productCode) {
//       toast.error("Please enter product code");
//       return;
//     }
//     try {
//       const res = await axios.get(`${BASE_URL}/api/search/product/${saleData.productCode}`, { withCredentials: true });
//       if (res?.data?.data) {
//         setSelectedProduct(res.data.data);
//         toast.success(`Product found: ${res.data.data.productName}`);
//       }
//     } catch (err) {
//       toast.error(err?.response?.data?.message || "Product not found");
//       setSelectedProduct(null);
//     }
//   };

//   const handleCreateSale = async (e) => {
//     e.preventDefault();
//     if (!selectedProduct) {
//       toast.error("Please search and select a product first");
//       return;
//     }
//     if (saleData.quantity > selectedProduct.quantity) {
//       toast.error(`Only ${selectedProduct.quantity} items available`);
//       return;
//     }
    
//     try {
//       const salePayload = {
//         productCode: selectedProduct.productCode,
//         productName: selectedProduct.productName,
//         quantity: saleData.quantity,
//         price: selectedProduct.price,
//         totalAmount: selectedProduct.price * saleData.quantity,
//         customerName: saleData.customerName || "Walk-in Customer",
//         paymentMethod: saleData.paymentMethod,
//         soldBy: user?._id
//       };
      
//       console.log("Sending sale payload:", salePayload);
      
//       const response = await axios.post(`${BASE_URL}/api/v1/create/sales`, salePayload, { withCredentials: true });
      
//       toast.success("Sale completed successfully!");
      
//       setCurrentSale({
//         ...response.data?.data,
//         productName: selectedProduct.productName,
//         productCode: selectedProduct.productCode,
//         quantity: saleData.quantity,
//         price: selectedProduct.price,
//         totalAmount: selectedProduct.price * saleData.quantity,
//         customerName: saleData.customerName || "Walk-in Customer",
//         customerPhone: saleData.customerPhone,
//         paymentMethod: saleData.paymentMethod,
//         saleDate: new Date().toLocaleString(),
//         receiptNumber: `INV-${Date.now().toString().slice(-8)}`,
//         soldBy: user?.fullName
//       });
      
//       setShowSaleModal(false);
//       setShowReceiptModal(true);
//       resetSaleForm();
//       fetchSales();
//     } catch (err) {
//       console.error("Sale error:", err);
//       toast.error(err?.response?.data?.message || "Failed to process sale");
//     }
//   };

//   const resetSaleForm = () => {
//     setSaleData({ 
//       productCode: '', 
//       quantity: 1, 
//       customerName: '', 
//       customerPhone: '',
//       paymentMethod: 'cash' 
//     });
//     setSelectedProduct(null);
//   };

//   const handlePrintReceipt = useReactToPrint({
//     content: () => receiptRef.current,
//     documentTitle: `Receipt_${currentSale?.receiptNumber || 'sale'}`,
//     onAfterPrint: () => {
//       toast.success("Receipt printed successfully!");
//       setShowReceiptModal(false);
//       setCurrentSale(null);
//     }
//   });

//   const handleDownloadReceipt = () => {
//     if (!currentSale) return;
    
//     const receiptHTML = `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <title>Receipt ${currentSale.receiptNumber}</title>
//         <style>
//           body { font-family: Arial, sans-serif; padding: 20px; }
//           .receipt { max-width: 400px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 10px; }
//           .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
//           .store-name { font-size: 24px; font-weight: bold; color: #042251; }
//           .receipt-title { font-size: 18px; margin-top: 5px; }
//           .details { margin-bottom: 20px; }
//           .detail-row { display: flex; justify-content: space-between; margin-bottom: 8px; }
//           .product-row { border-top: 1px solid #eee; padding-top: 10px; margin-top: 10px; }
//           .total-row { border-top: 2px solid #333; padding-top: 10px; margin-top: 10px; font-weight: bold; }
//           .footer { text-align: center; margin-top: 20px; padding-top: 10px; border-top: 1px solid #ddd; font-size: 12px; }
//         </style>
//       </head>
//       <body>
//         <div class="receipt">
//           <div class="header">
//             <div class="store-name">Kulan Sport Store</div>
//             <div class="receipt-title">SALES RECEIPT</div>
//           </div>
//           <div class="details">
//             <div class="detail-row"><strong>Receipt No:</strong> ${currentSale.receiptNumber}</div>
//             <div class="detail-row"><strong>Date:</strong> ${currentSale.saleDate}</div>
//             <div class="detail-row"><strong>Cashier:</strong> ${currentSale.soldBy || 'Sales Staff'}</div>
//             <div class="detail-row"><strong>Customer:</strong> ${currentSale.customerName}</div>
//             ${currentSale.customerPhone ? `<div class="detail-row"><strong>Phone:</strong> ${currentSale.customerPhone}</div>` : ''}
//           </div>
//           <div class="product-row">
//             <div class="detail-row"><strong>Product:</strong> ${currentSale.productName}</div>
//             <div class="detail-row"><strong>Product Code:</strong> ${currentSale.productCode}</div>
//             <div class="detail-row"><strong>Quantity:</strong> ${currentSale.quantity}</div>
//             <div class="detail-row"><strong>Unit Price:</strong> $${currentSale.price}</div>
//             <div class="detail-row total-row"><strong>Total Amount:</strong> $${currentSale.totalAmount}</div>
//             <div class="detail-row"><strong>Payment Method:</strong> ${currentSale.paymentMethod.toUpperCase()}</div>
//           </div>
//           <div class="footer">
//             <p>Thank you for shopping at Kulan Sport!</p>
//             <p>For inquiries: info@kulansport.com | Tel: +252 123 456 789</p>
//           </div>
//         </div>
//       </body>
//       </html>
//     `;
    
//     const blob = new Blob([receiptHTML], { type: 'text/html' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `Receipt_${currentSale.receiptNumber}.html`;
//     a.click();
//     URL.revokeObjectURL(url);
//     toast.success("Receipt downloaded!");
//   };

//   const getFilteredSales = () => {
//     let filtered = [...sales];
    
//     if (dateFilter === 'today') {
//       const today = new Date().toDateString();
//       filtered = sales.filter(s => new Date(s.createdAt).toDateString() === today);
//     } else if (dateFilter === 'week') {
//       const weekAgo = new Date();
//       weekAgo.setDate(weekAgo.getDate() - 7);
//       filtered = sales.filter(s => new Date(s.createdAt) >= weekAgo);
//     } else if (dateFilter === 'month') {
//       const monthAgo = new Date();
//       monthAgo.setMonth(monthAgo.getMonth() - 1);
//       filtered = sales.filter(s => new Date(s.createdAt) >= monthAgo);
//     }
    
//     if (searchTerm) {
//       filtered = filtered.filter(sale =>
//         sale.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         sale.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         sale.productCode?.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     return filtered;
//   };

//   const totalSales = sales.reduce((sum, sale) => sum + (sale.totalAmount || 0), 0);
//   const todaySales = sales.filter(s => new Date(s.createdAt).toDateString() === new Date().toDateString());
//   const todayTotal = todaySales.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
//   const filteredSales = getFilteredSales();

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary-Color"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <motion.div 
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-gradient-to-r from-orange-600 to-orange-800 rounded-2xl p-8 text-white mb-8 shadow-lg"
//         >
//           <div className="flex items-center justify-between flex-wrap gap-4">
//             <div>
//               <h1 className="text-3xl font-bold">Sales Dashboard</h1>
//               <p className="text-white/80 mt-1">Welcome, {user?.fullName?.split(" ")[0] || "Staff"}. Process sales and track transactions.</p>
//             </div>
//             <div className="bg-white/20 p-3 rounded-full">
//               <FaCashRegister className="text-3xl" />
//             </div>
//           </div>
//         </motion.div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white"
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-white/80">Today's Sales</p>
//                 <p className="text-2xl font-bold">${todayTotal.toLocaleString()}</p>
//                 <p className="text-sm text-white/70 mt-1">{todaySales.length} transactions</p>
//               </div>
//               <FaCashRegister className="text-3xl text-white/70" />
//             </div>
//           </motion.div>
          
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1 }}
//             className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white"
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-white/80">Total Sales (All Time)</p>
//                 <p className="text-2xl font-bold">${totalSales.toLocaleString()}</p>
//                 <p className="text-sm text-white/70 mt-1">{sales.length} total transactions</p>
//               </div>
//               <FaChartBar className="text-3xl text-white/70" />
//             </div>
//           </motion.div>
          
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white"
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-white/80">Average Sale</p>
//                 <p className="text-2xl font-bold">${sales.length ? (totalSales / sales.length).toFixed(2) : '0'}</p>
//                 <p className="text-sm text-white/70 mt-1">per transaction</p>
//               </div>
//               <FaShoppingBag className="text-3xl text-white/70" />
//             </div>
//           </motion.div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
//           <button
//             onClick={() => setShowSaleModal(true)}
//             className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:shadow-lg transition-all duration-300"
//           >
//             <FaPlus /> New Sale
//           </button>
          
//           <div className="flex gap-3">
//             <select
//               value={dateFilter}
//               onChange={(e) => setDateFilter(e.target.value)}
//               className="p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
//             >
//               <option value="all">All Time</option>
//               <option value="today">Today</option>
//               <option value="week">This Week</option>
//               <option value="month">This Month</option>
//             </select>
            
//             <div className="relative">
//               <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search by product or customer..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none w-64"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Sales Table */}
//         <motion.div 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="bg-white rounded-2xl shadow-lg overflow-hidden"
//         >
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Receipt #</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Customer</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Product</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Qty</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Total</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Payment</th>
//                   <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredSales.map((sale) => (
//                   <tr key={sale._id} className="border-b hover:bg-gray-50 transition">
//                     <td className="px-6 py-4 text-sm font-mono">#{sale._id?.slice(-8)}</td>
//                     <td className="px-6 py-4">{sale.customerName || "Walk-in Customer"}</td>
//                     <td className="px-6 py-4">{sale.productName}</td>
//                     <td className="px-6 py-4">{sale.quantity}</td>
//                     <td className="px-6 py-4 font-semibold text-green-600">${sale.totalAmount}</td>
//                     <td className="px-6 py-4">
//                       <span className="capitalize px-2 py-1 bg-gray-100 rounded-full text-xs">
//                         {sale.paymentMethod}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 text-sm text-gray-500">
//                       {new Date(sale.createdAt).toLocaleString()}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           {filteredSales.length === 0 && (
//             <div className="text-center py-12">
//               <FaShoppingBag className="text-6xl text-gray-300 mx-auto mb-4" />
//               <p className="text-gray-500 text-lg">No sales records found</p>
//               <button
//                 onClick={() => setShowSaleModal(true)}
//                 className="mt-4 text-orange-600 hover:text-orange-700 transition font-semibold"
//               >
//                 + Create your first sale
//               </button>
//             </div>
//           )}
//         </motion.div>
//       </div>

//       {/* New Sale Modal */}
//       <AnimatePresence>
//         {showSaleModal && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <motion.div 
//               initial={{ scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.9, opacity: 0 }}
//               className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
//             >
//               <div className="flex justify-between items-center mb-4">
//                 <h2 className="text-2xl font-bold text-secondary-Color">New Sale</h2>
//                 <button
//                   onClick={() => {
//                     setShowSaleModal(false);
//                     resetSaleForm();
//                   }}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <FaTimes />
//                 </button>
//               </div>
              
//               <form onSubmit={handleCreateSale}>
//                 <div className="space-y-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Product Code *</label>
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         value={saleData.productCode}
//                         onChange={(e) => setSaleData({...saleData, productCode: e.target.value.toUpperCase()})}
//                         className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
//                         placeholder="Enter product code"
//                         required
//                       />
//                       <button
//                         type="button"
//                         onClick={handleSearchProduct}
//                         className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700 transition"
//                       >
//                         <FaSearch />
//                       </button>
//                     </div>
//                   </div>
                  
//                   {selectedProduct && (
//                     <div className="bg-green-50 p-3 rounded-lg border border-green-200">
//                       <p><strong className="text-green-700">Product:</strong> <span className="text-green-800">{selectedProduct.productName}</span></p>
//                       <p><strong className="text-green-700">Price:</strong> <span className="text-green-800 font-bold">${selectedProduct.price}</span></p>
//                       <p><strong className="text-green-700">Available:</strong> <span className="text-green-800">{selectedProduct.quantity} items</span></p>
//                     </div>
//                   )}
                  
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
//                     <input
//                       type="number"
//                       value={saleData.quantity}
//                       onChange={(e) => setSaleData({...saleData, quantity: parseInt(e.target.value)})}
//                       className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
//                       min="1"
//                       required
//                     />
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name (Optional)</label>
//                     <input
//                       type="text"
//                       value={saleData.customerName}
//                       onChange={(e) => setSaleData({...saleData, customerName: e.target.value})}
//                       className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
//                       placeholder="Walk-in Customer"
//                     />
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Customer Phone (Optional)</label>
//                     <input
//                       type="tel"
//                       value={saleData.customerPhone}
//                       onChange={(e) => setSaleData({...saleData, customerPhone: e.target.value})}
//                       className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
//                       placeholder="Customer phone number"
//                     />
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
//                     <select
//                       value={saleData.paymentMethod}
//                       onChange={(e) => setSaleData({...saleData, paymentMethod: e.target.value})}
//                       className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
//                     >
//                       <option value="cash">Cash</option>
//                       <option value="card">Credit/Debit Card</option>
//                       <option value="mobile_money">Mobile Money</option>
//                       <option value="zaad">Zaad</option>
//                     </select>
//                   </div>
                  
//                   {selectedProduct && (
//                     <div className="bg-gray-50 p-3 rounded-lg">
//                       <p className="text-center">
//                         <strong>Total Amount:</strong> 
//                         <span className="text-2xl font-bold text-green-600 ml-2">
//                           ${(selectedProduct.price * saleData.quantity).toFixed(2)}
//                         </span>
//                       </p>
//                     </div>
//                   )}
//                 </div>
                
//                 <div className="flex gap-3 mt-6">
//                   <button type="submit" className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold transition-all duration-300">
//                     <FaSave className="inline mr-2" /> Complete Sale
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setShowSaleModal(false);
//                       resetSaleForm();
//                     }}
//                     className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
//                   >
//                     <FaUndo className="inline mr-2" /> Cancel
//                   </button>
//                 </div>
//               </form>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>

//       {/* Receipt Modal */}
//       <AnimatePresence>
//         {showReceiptModal && currentSale && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <motion.div 
//               initial={{ scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.9, opacity: 0 }}
//               className="bg-white rounded-2xl p-6 w-full max-w-md"
//             >
//               {/* Receipt Content */}
//               <div ref={receiptRef} className="p-4">
//                 <div className="text-center border-b pb-4 mb-4">
//                   <h2 className="text-2xl font-bold text-secondary-Color">Kulan Sport Store</h2>
//                   <p className="text-sm text-gray-500">Sales Receipt</p>
//                 </div>
                
//                 <div className="space-y-2 mb-4">
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Receipt No:</span>
//                     <span className="font-mono font-semibold">{currentSale.receiptNumber}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Date:</span>
//                     <span>{currentSale.saleDate}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Cashier:</span>
//                     <span>{currentSale.soldBy || 'Sales Staff'}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Customer:</span>
//                     <span>{currentSale.customerName}</span>
//                   </div>
//                   {currentSale.customerPhone && (
//                     <div className="flex justify-between">
//                       <span className="text-gray-600">Phone:</span>
//                       <span>{currentSale.customerPhone}</span>
//                     </div>
//                   )}
//                 </div>
                
//                 <div className="border-t border-b py-3 mb-4">
//                   <div className="flex justify-between font-semibold mb-2">
//                     <span>Product</span>
//                     <span>Amount</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>{currentSale.productName} x {currentSale.quantity}</span>
//                     <span>${currentSale.totalAmount}</span>
//                   </div>
//                 </div>
                
//                 <div className="space-y-2 mb-4">
//                   <div className="flex justify-between font-bold">
//                     <span>TOTAL</span>
//                     <span className="text-green-600">${currentSale.totalAmount}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Payment Method:</span>
//                     <span className="capitalize">{currentSale.paymentMethod}</span>
//                   </div>
//                 </div>
                
//                 <div className="text-center text-xs text-gray-500 border-t pt-4">
//                   <p>Thank you for shopping at Kulan Sport!</p>
//                   <p>For inquiries: info@kulansport.com | Tel: +252 123 456 789</p>
//                 </div>
//               </div>
              
//               <div className="flex gap-3 mt-4">
//                 <button
//                   onClick={handlePrintReceipt}
//                   className="flex-1 bg-secondary-Color text-white py-2 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary-Color transition"
//                 >
//                   <FaPrint /> Print Receipt
//                 </button>
//                 <button
//                   onClick={handleDownloadReceipt}
//                   className="flex-1 bg-green-500 text-white py-2 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-600 transition"
//                 >
//                   <FaDownload /> Download
//                 </button>
//                 <button
//                   onClick={() => {
//                     setShowReceiptModal(false);
//                     setCurrentSale(null);
//                   }}
//                   className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-xl font-semibold hover:bg-gray-300 transition"
//                 >
//                   Close
//                 </button>
//               </div>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default SalesStaffDashboard;


// component/dashboards/SalesStaffDashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { BASE_URL } from '../../utils/constatnt';
import toast from 'react-hot-toast';
import { 
  FaCashRegister, FaChartBar, FaShoppingBag,
  FaSearch, FaPlus, FaPrint, FaDownload,
  FaTimes, FaSave, FaUndo, FaPhone, FaUser
} from 'react-icons/fa';
import { useReactToPrint } from 'react-to-print';

const SalesStaffDashboard = () => {
  const user = useSelector((store) => store?.user);
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSaleModal, setShowSaleModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentSale, setCurrentSale] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all');
  const receiptRef = useRef();

  const [saleData, setSaleData] = useState({
    productCode: '',
    quantity: 1,
    customerName: '',
    customerPhone: '',
    paymentMethod: 'cash'
  });

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/Get/All/Sales`, { withCredentials: true });
      setSales(res?.data?.data || []);
    } catch (err) {
      console.error("Fetch sales error:", err);
      toast.error("Failed to fetch sales data");
    } finally {
      setLoading(false);
    }
  };

  const handleSearchProduct = async () => {
    if (!saleData.productCode) {
      toast.error("Please enter product code");
      return;
    }
    try {
      const res = await axios.get(`${BASE_URL}/api/search/product/${saleData.productCode}`, { withCredentials: true });
      if (res?.data?.data) {
        setSelectedProduct(res.data.data);
        toast.success(`Product found: ${res.data.data.productName}`);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Product not found");
      setSelectedProduct(null);
    }
  };

  const handleCreateSale = async (e) => {
    e.preventDefault();
    if (!selectedProduct) {
      toast.error("Please search and select a product first");
      return;
    }
    if (saleData.quantity > selectedProduct.quantity) {
      toast.error(`Only ${selectedProduct.quantity} items available`);
      return;
    }
    
    try {
      // Map payment method to valid enum values
      let validPaymentMethod = saleData.paymentMethod;
      if (validPaymentMethod === 'zaad') validPaymentMethod = 'zaad';
      if (validPaymentMethod === 'edahab') validPaymentMethod = 'edahab';
      if (validPaymentMethod === 'mobile_money') validPaymentMethod = 'mobile_money';
      
      const salePayload = {
        productCode: selectedProduct.productCode,
        productName: selectedProduct.productName,
        quantity: saleData.quantity,
        price: selectedProduct.price,
        totalAmount: selectedProduct.price * saleData.quantity,
        customerName: saleData.customerName || "Walk-in Customer",
        customerPhone: saleData.customerPhone || "",
        paymentMethod: validPaymentMethod,
        soldBy: user?._id
      };
      
      console.log("Sending sale payload:", salePayload);
      
      const response = await axios.post(`${BASE_URL}/api/v1/create/sales`, salePayload, { withCredentials: true });
      
      toast.success("Sale completed successfully!");
      
      setCurrentSale({
        ...response.data?.data,
        productName: selectedProduct.productName,
        productCode: selectedProduct.productCode,
        quantity: saleData.quantity,
        price: selectedProduct.price,
        totalAmount: selectedProduct.price * saleData.quantity,
        customerName: saleData.customerName || "Walk-in Customer",
        customerPhone: saleData.customerPhone,
        paymentMethod: saleData.paymentMethod,
        saleDate: new Date().toLocaleString(),
        receiptNumber: `INV-${Date.now().toString().slice(-8)}`,
        soldBy: user?.fullName
      });
      
      setShowSaleModal(false);
      setShowReceiptModal(true);
      resetSaleForm();
      fetchSales();
    } catch (err) {
      console.error("Sale error:", err);
      toast.error(err?.response?.data?.message || "Failed to process sale");
    }
  };

  const resetSaleForm = () => {
    setSaleData({ 
      productCode: '', 
      quantity: 1, 
      customerName: '', 
      customerPhone: '',
      paymentMethod: 'cash' 
    });
    setSelectedProduct(null);
  };

  const handlePrintReceipt = useReactToPrint({
    content: () => receiptRef.current,
    documentTitle: `Receipt_${currentSale?.receiptNumber || 'sale'}`,
    onAfterPrint: () => {
      toast.success("Receipt printed successfully!");
      setShowReceiptModal(false);
      setCurrentSale(null);
    }
  });

  const handleDownloadReceipt = () => {
    if (!currentSale) return;
    
    const receiptHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt ${currentSale.receiptNumber}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .receipt { max-width: 400px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 10px; }
          .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
          .store-name { font-size: 24px; font-weight: bold; color: #042251; }
          .receipt-title { font-size: 18px; margin-top: 5px; }
          .details { margin-bottom: 20px; }
          .detail-row { display: flex; justify-content: space-between; margin-bottom: 8px; }
          .product-row { border-top: 1px solid #eee; padding-top: 10px; margin-top: 10px; }
          .total-row { border-top: 2px solid #333; padding-top: 10px; margin-top: 10px; font-weight: bold; }
          .footer { text-align: center; margin-top: 20px; padding-top: 10px; border-top: 1px solid #ddd; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="receipt">
          <div class="header">
            <div class="store-name">Kulan Sport Store</div>
            <div class="receipt-title">SALES RECEIPT</div>
          </div>
          <div class="details">
            <div class="detail-row"><strong>Receipt No:</strong> ${currentSale.receiptNumber}</div>
            <div class="detail-row"><strong>Date:</strong> ${currentSale.saleDate}</div>
            <div class="detail-row"><strong>Cashier:</strong> ${currentSale.soldBy || 'Sales Staff'}</div>
            <div class="detail-row"><strong>Customer:</strong> ${currentSale.customerName}</div>
            ${currentSale.customerPhone ? `<div class="detail-row"><strong>Phone:</strong> ${currentSale.customerPhone}</div>` : ''}
          </div>
          <div class="product-row">
            <div class="detail-row"><strong>Product:</strong> ${currentSale.productName}</div>
            <div class="detail-row"><strong>Product Code:</strong> ${currentSale.productCode}</div>
            <div class="detail-row"><strong>Quantity:</strong> ${currentSale.quantity}</div>
            <div class="detail-row"><strong>Unit Price:</strong> $${currentSale.price}</div>
            <div class="detail-row total-row"><strong>Total Amount:</strong> $${currentSale.totalAmount}</div>
            <div class="detail-row"><strong>Payment Method:</strong> ${currentSale.paymentMethod.toUpperCase()}</div>
          </div>
          <div class="footer">
            <p>Thank you for shopping at Kulan Sport!</p>
            <p>For inquiries: info@kulansport.com | Tel: +252 123 456 789</p>
          </div>
        </div>
      </body>
      </html>
    `;
    
    const blob = new Blob([receiptHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt_${currentSale.receiptNumber}.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Receipt downloaded!");
  };

  const getFilteredSales = () => {
    let filtered = [...sales];
    
    if (dateFilter === 'today') {
      const today = new Date().toDateString();
      filtered = sales.filter(s => new Date(s.createdAt).toDateString() === today);
    } else if (dateFilter === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      filtered = sales.filter(s => new Date(s.createdAt) >= weekAgo);
    } else if (dateFilter === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      filtered = sales.filter(s => new Date(s.createdAt) >= monthAgo);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(sale =>
        sale.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.productCode?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  };

  const totalSales = sales.reduce((sum, sale) => sum + (sale.totalAmount || 0), 0);
  const todaySales = sales.filter(s => new Date(s.createdAt).toDateString() === new Date().toDateString());
  const todayTotal = todaySales.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
  const filteredSales = getFilteredSales();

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
          className="bg-gradient-to-r from-orange-600 to-orange-800 rounded-2xl p-8 text-white mb-8 shadow-lg"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold">Sales Dashboard</h1>
              <p className="text-white/80 mt-1">Welcome, {user?.fullName?.split(" ")[0] || "Staff"}. Process sales and track transactions.</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <FaCashRegister className="text-3xl" />
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Today's Sales</p>
                <p className="text-2xl font-bold">${todayTotal.toLocaleString()}</p>
                <p className="text-sm text-white/70 mt-1">{todaySales.length} transactions</p>
              </div>
              <FaCashRegister className="text-3xl text-white/70" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Total Sales (All Time)</p>
                <p className="text-2xl font-bold">${totalSales.toLocaleString()}</p>
                <p className="text-sm text-white/70 mt-1">{sales.length} total transactions</p>
              </div>
              <FaChartBar className="text-3xl text-white/70" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80">Average Sale</p>
                <p className="text-2xl font-bold">${sales.length ? (totalSales / sales.length).toFixed(2) : '0'}</p>
                <p className="text-sm text-white/70 mt-1">per transaction</p>
              </div>
              <FaShoppingBag className="text-3xl text-white/70" />
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <button
            onClick={() => setShowSaleModal(true)}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:shadow-lg transition-all duration-300"
          >
            <FaPlus /> New Sale
          </button>
          
          <div className="flex gap-3">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by product or customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none w-64"
              />
            </div>
          </div>
        </div>

        {/* Sales Table */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Receipt #</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Product</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Qty</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Total</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Payment</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredSales.map((sale) => (
                  <tr key={sale._id} className="border-b hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm font-mono">#{sale._id?.slice(-8)}</td>
                    <td className="px-6 py-4">{sale.customerName || "Walk-in Customer"}</td>
                    <td className="px-6 py-4">{sale.productName}</td>
                    <td className="px-6 py-4">{sale.quantity}</td>
                    <td className="px-6 py-4 font-semibold text-green-600">${sale.totalAmount}</td>
                    <td className="px-6 py-4">
                      <span className="capitalize px-2 py-1 bg-gray-100 rounded-full text-xs">
                        {sale.paymentMethod}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(sale.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredSales.length === 0 && (
            <div className="text-center py-12">
              <FaShoppingBag className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No sales records found</p>
              <button
                onClick={() => setShowSaleModal(true)}
                className="mt-4 text-orange-600 hover:text-orange-700 transition font-semibold"
              >
                + Create your first sale
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* New Sale Modal */}
      <AnimatePresence>
        {showSaleModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-secondary-Color">New Sale</h2>
                <button
                  onClick={() => {
                    setShowSaleModal(false);
                    resetSaleForm();
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes />
                </button>
              </div>
              
              <form onSubmit={handleCreateSale}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Code *</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={saleData.productCode}
                        onChange={(e) => setSaleData({...saleData, productCode: e.target.value.toUpperCase()})}
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                        placeholder="Enter product code"
                        required
                      />
                      <button
                        type="button"
                        onClick={handleSearchProduct}
                        className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700 transition"
                      >
                        <FaSearch />
                      </button>
                    </div>
                  </div>
                  
                  {selectedProduct && (
                    <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                      <p><strong className="text-green-700">Product:</strong> <span className="text-green-800">{selectedProduct.productName}</span></p>
                      <p><strong className="text-green-700">Price:</strong> <span className="text-green-800 font-bold">${selectedProduct.price}</span></p>
                      <p><strong className="text-green-700">Available:</strong> <span className="text-green-800">{selectedProduct.quantity} items</span></p>
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                    <input
                      type="number"
                      value={saleData.quantity}
                      onChange={(e) => setSaleData({...saleData, quantity: parseInt(e.target.value)})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                      min="1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                      <FaUser /> Customer Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={saleData.customerName}
                      onChange={(e) => setSaleData({...saleData, customerName: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                      placeholder="Walk-in Customer"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                      <FaPhone /> Customer Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      value={saleData.customerPhone}
                      onChange={(e) => setSaleData({...saleData, customerPhone: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                      placeholder="Customer phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method *</label>
                    <select
                      value={saleData.paymentMethod}
                      onChange={(e) => setSaleData({...saleData, paymentMethod: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                      required
                    >
                      <option value="cash">💵 Cash</option>
                      <option value="card">💳 Credit/Debit Card</option>
                      <option value="mobile_money">📱 Mobile Money</option>
                      <option value="zaad">🇸🇴 Zaad</option>
                      <option value="edahab">💰 E-Dahab</option>
                    </select>
                  </div>
                  
                  {selectedProduct && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-center">
                        <strong>Total Amount:</strong> 
                        <span className="text-2xl font-bold text-green-600 ml-2">
                          ${(selectedProduct.price * saleData.quantity).toFixed(2)}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-3 mt-6">
                  <button type="submit" className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold transition-all duration-300">
                    <FaSave className="inline mr-2" /> Complete Sale
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSaleModal(false);
                      resetSaleForm();
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
                  >
                    <FaUndo className="inline mr-2" /> Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Receipt Modal */}
      <AnimatePresence>
        {showReceiptModal && currentSale && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md"
            >
              <div ref={receiptRef} className="p-4">
                <div className="text-center border-b pb-4 mb-4">
                  <h2 className="text-2xl font-bold text-secondary-Color">Kulan Sport Store</h2>
                  <p className="text-sm text-gray-500">Sales Receipt</p>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Receipt No:</span>
                    <span className="font-mono font-semibold">{currentSale.receiptNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span>{currentSale.saleDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cashier:</span>
                    <span>{currentSale.soldBy || 'Sales Staff'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer:</span>
                    <span>{currentSale.customerName}</span>
                  </div>
                  {currentSale.customerPhone && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span>{currentSale.customerPhone}</span>
                    </div>
                  )}
                </div>
                
                <div className="border-t border-b py-3 mb-4">
                  <div className="flex justify-between font-semibold mb-2">
                    <span>Product</span>
                    <span>Amount</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{currentSale.productName} x {currentSale.quantity}</span>
                    <span>${currentSale.totalAmount}</span>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between font-bold">
                    <span>TOTAL</span>
                    <span className="text-green-600">${currentSale.totalAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="capitalize">{currentSale.paymentMethod}</span>
                  </div>
                </div>
                
                <div className="text-center text-xs text-gray-500 border-t pt-4">
                  <p>Thank you for shopping at Kulan Sport!</p>
                  <p>For inquiries: info@kulansport.com | Tel: +252 123 456 789</p>
                </div>
              </div>
              
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handlePrintReceipt}
                  className="flex-1 bg-secondary-Color text-white py-2 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary-Color transition"
                >
                  <FaPrint /> Print Receipt
                </button>
                <button
                  onClick={handleDownloadReceipt}
                  className="flex-1 bg-green-500 text-white py-2 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-600 transition"
                >
                  <FaDownload /> Download
                </button>
                <button
                  onClick={() => {
                    setShowReceiptModal(false);
                    setCurrentSale(null);
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-xl font-semibold hover:bg-gray-300 transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SalesStaffDashboard;