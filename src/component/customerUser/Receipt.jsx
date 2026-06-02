// // component/customerUser/Receipt.jsx
// import React, { useEffect, useState } from 'react';
// import { useSelector } from 'react-redux';
// import useReceipt from '../../Hooks/useReceipt';
// import { FaCheckCircle, FaPrint, FaDownload, FaShare } from 'react-icons/fa';
// import { motion } from 'framer-motion';

// const Receipt = () => {
//   const [showmeBTN, setShowmeBTN] = useState(null);
//   const getALLpaymentPaid = useReceipt();
//   const paymentpaid = useSelector((store) => store?.paymentpaid);

//   useEffect(() => {
//     getALLpaymentPaid();
//   }, []);

//   if (!paymentpaid || paymentpaid.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="bg-gray-100 p-6 rounded-full inline-flex mb-4">
//             <FaCheckCircle className="text-6xl text-gray-400" />
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">No Receipts Found</h2>
//           <p className="text-gray-600">You haven't made any payments yet.</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="container mx-auto px-4">
//         <h1 className="text-3xl font-bold text-secondary-Color mb-6">Payment Receipts</h1>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {paymentpaid?.map((item, idx) => (
//             <motion.div 
//               key={item?._id} 
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.1 }}
//               onMouseEnter={() => setShowmeBTN(item?._id)}
//               onMouseLeave={() => setShowmeBTN(null)}
//               className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
//             >
//               <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 text-white text-center">
//                 <FaCheckCircle className="text-4xl mx-auto mb-2" />
//                 <h2 className="text-xl font-bold">Payment Successful</h2>
//               </div>
              
//               <div className="p-6 space-y-3">
//                 <div className="flex justify-between items-center border-b pb-2">
//                   <span className="text-gray-500">Customer</span>
//                   <span className="font-semibold">{item?.customerName}</span>
//                 </div>
//                 <div className="flex justify-between items-center border-b pb-2">
//                   <span className="text-gray-500">Payment Method</span>
//                   <span className="font-semibold capitalize">{item?.paymentMethod}</span>
//                 </div>
//                 <div className="flex justify-between items-center border-b pb-2">
//                   <span className="text-gray-500">Payment Status</span>
//                   <span className="text-green-600 font-semibold">{item?.paymentStatus}</span>
//                 </div>
//                 <div className="flex justify-between items-center border-b pb-2">
//                   <span className="text-gray-500">Amount Paid</span>
//                   <span className="text-xl font-bold text-green-600">${item?.amount}</span>
//                 </div>
//                 <div className="flex justify-between items-center border-b pb-2">
//                   <span className="text-gray-500">Order ID</span>
//                   <span className="text-sm font-mono">{item?.orderId?.slice(-8)}</span>
//                 </div>
//                 <div className="flex justify-between items-center border-b pb-2">
//                   <span className="text-gray-500">Transaction ID</span>
//                   <span className="text-sm font-mono">{item?.transactionNo?.slice(-8)}</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="text-gray-500">Date</span>
//                   <span className="text-sm">{new Date(item?.createdAt).toLocaleDateString()}</span>
//                 </div>
//               </div>

//               <div className={`p-4 bg-gray-50 flex gap-3 transition-all duration-300 ${showmeBTN === item?._id ? 'block' : 'hidden'}`}>
//                 <button 
//                   onClick={() => window.print()}
//                   className="flex-1 bg-secondary-Color text-white px-4 py-2 rounded-lg hover:bg-primary-Color transition flex items-center justify-center gap-2"
//                 >
//                   <FaPrint /> Print
//                 </button>
//                 <button className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition flex items-center justify-center gap-2">
//                   <FaDownload /> Download
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Receipt;



// component/customerUser/Receipt.jsx
import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import useReceipt from '../../Hooks/useReceipt';
import { 
  FaCheckCircle, FaPrint, FaDownload, FaCalendar, 
  FaFilter, FaTimes, FaSearch, FaEye, FaSpinner,
  FaArrowRight, FaUndo, FaFilePdf, FaFileExcel
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useReactToPrint } from 'react-to-print';
import axios from 'axios';
import { BASE_URL } from '../../utils/constatnt';
import toast from 'react-hot-toast';

const Receipt = () => {
  const [showmeBTN, setShowmeBTN] = useState(null);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [dateFilterType, setDateFilterType] = useState('all'); // all, today, week, month, custom
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [viewingReceipt, setViewingReceipt] = useState(null);
  const [receiptsData, setReceiptsData] = useState([]);
  
  const user = useSelector((store) => store?.user);
  const printRef = useRef();

  useEffect(() => {
    fetchAllReceipts();
  }, []);

  const fetchAllReceipts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/get/my/receipt`, { withCredentials: true });
      if (res?.data?.data) {
        setReceiptsData(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching receipts:", err);
      toast.error("Failed to fetch receipts");
    } finally {
      setLoading(false);
    }
  };

  // Fetch receipts by date range using API
  const fetchReceiptsByDateRange = async (startDate, endDate) => {
    setLoading(true);
    try {
      // Format: "2024-01-01_2024-01-31"
      const dateRange = `${startDate}_${endDate}`;
      const res = await axios.get(`${BASE_URL}/api/v1/get/receipt/by/date/${dateRange}`, { withCredentials: true });
      
      if (res?.data?.data) {
        setReceiptsData(res.data.data);
        toast.success(`Found ${res.data.data.length} receipts between ${startDate} and ${endDate}`);
      } else {
        setReceiptsData([]);
        toast.info("No receipts found for the selected date range");
      }
    } catch (err) {
      console.error("Error fetching receipts by date range:", err);
      toast.error(err?.response?.data?.message || "Failed to fetch receipts");
      setReceiptsData([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch receipts by single date
  const fetchReceiptsBySingleDate = async (date) => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/get/receipt/by/date/${date}`, { withCredentials: true });
      
      if (res?.data?.data) {
        setReceiptsData(res.data.data);
        toast.success(`Found ${res.data.data.length} receipts on ${date}`);
      } else {
        setReceiptsData([]);
        toast.info("No receipts found for the selected date");
      }
    } catch (err) {
      console.error("Error fetching receipts by date:", err);
      toast.error(err?.response?.data?.message || "Failed to fetch receipts");
      setReceiptsData([]);
    } finally {
      setLoading(false);
    }
  };

  // Apply date filter
  const applyDateFilter = async () => {
    if (dateFilterType === 'today') {
      const today = new Date().toISOString().split('T')[0];
      await fetchReceiptsBySingleDate(today);
    } 
    else if (dateFilterType === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const endDate = new Date().toISOString().split('T')[0];
      const startDate = weekAgo.toISOString().split('T')[0];
      await fetchReceiptsByDateRange(startDate, endDate);
    }
    else if (dateFilterType === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      const endDate = new Date().toISOString().split('T')[0];
      const startDate = monthAgo.toISOString().split('T')[0];
      await fetchReceiptsByDateRange(startDate, endDate);
    }
    else if (dateFilterType === 'custom' && fromDate && toDate) {
      await fetchReceiptsByDateRange(fromDate, toDate);
    }
    else if (dateFilterType === 'custom' && fromDate && !toDate) {
      await fetchReceiptsBySingleDate(fromDate);
    }
    else if (dateFilterType === 'all') {
      await fetchAllReceipts();
    }
  };

  // Get single receipt by ID
  const fetchSingleReceipt = async (receiptId) => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/get/my/One/receipt/${receiptId}`, { withCredentials: true });
      if (res?.data?.data) {
        setViewingReceipt(res.data.data);
        setShowViewModal(true);
      }
    } catch (err) {
      toast.error("Failed to fetch receipt details");
    }
  };

  // Filter receipts locally for search (date filtering is done via API)
  const getFilteredReceipts = () => {
    let filtered = [...receiptsData];
    
    // Apply search filter locally
    if (searchTerm) {
      filtered = filtered.filter(r =>
        r.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.orderId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.transactionNo?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  };

  const resetFilters = () => {
    setDateFilterType('all');
    setFromDate('');
    setToDate('');
    setSearchTerm('');
    fetchAllReceipts();
  };

  const handlePrintReceipt = useReactToPrint({
    content: () => printRef.current,
    documentTitle: `Receipt_${selectedReceipt?.orderId || 'receipt'}`,
    onAfterPrint: () => {
      setShowPrintModal(false);
      setSelectedReceipt(null);
    }
  });

  const handleDownloadReceipt = (item) => {
    const receiptHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt ${item.orderId?.slice(-8)}</title>
        <style>
          body { font-family: 'Arial', sans-serif; padding: 40px; background: #f5f5f5; }
          .receipt-container { max-width: 500px; margin: 0 auto; background: white; border-radius: 15px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); overflow: hidden; }
          .receipt-header { background: linear-gradient(135deg, #042251, #0b2d5a); color: white; padding: 30px; text-align: center; }
          .store-name { font-size: 28px; font-weight: bold; margin-bottom: 5px; }
          .receipt-title { font-size: 14px; opacity: 0.9; }
          .receipt-body { padding: 30px; }
          .detail-row { display: flex; justify-content: space-between; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #eee; }
          .detail-label { font-weight: 600; color: #555; }
          .detail-value { color: #333; }
          .total-row { background: #f0fdf4; padding: 15px; border-radius: 10px; margin-top: 20px; }
          .total-label { font-size: 18px; font-weight: bold; }
          .total-value { font-size: 24px; font-weight: bold; color: #22c55e; }
          .footer { text-align: center; padding: 20px; background: #f8f9fa; font-size: 12px; color: #666; }
          .status-badge { display: inline-block; padding: 5px 15px; border-radius: 20px; font-size: 12px; font-weight: bold; }
          .status-paid { background: #dcfce7; color: #16a34a; }
        </style>
      </head>
      <body>
        <div class="receipt-container">
          <div class="receipt-header">
            <div class="store-name">🏃 Kulan Sport Store</div>
            <div class="receipt-title">Payment Receipt</div>
          </div>
          <div class="receipt-body">
            <div class="detail-row">
              <span class="detail-label">Receipt No:</span>
              <span class="detail-value">${item.orderId?.slice(-8)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Transaction ID:</span>
              <span class="detail-value">${item.transactionNo?.slice(-8)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Date & Time:</span>
              <span class="detail-value">${new Date(item.createdAt).toLocaleString()}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Customer:</span>
              <span class="detail-value">${item.customerName || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Payment Method:</span>
              <span class="detail-value capitalize">${item.paymentMethod}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Payment Status:</span>
              <span class="detail-value"><span class="status-badge status-paid">✓ ${item.paymentStatus}</span></span>
            </div>
            <div class="total-row">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="total-label">Total Amount Paid:</span>
                <span class="total-value">$${item.amount}</span>
              </div>
            </div>
          </div>
          <div class="footer">
            <p>Thank you for shopping at Kulan Sport!</p>
            <p>For inquiries: info@kulansport.com | Tel: +252 123 456 789</p>
            <p style="margin-top: 10px;">Generated on: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      </body>
      </html>
    `;
    
    const blob = new Blob([receiptHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt_${item.orderId?.slice(-8)}.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Receipt downloaded!");
  };

  const filteredReceipts = getFilteredReceipts();
  const totalAmount = filteredReceipts.reduce((sum, r) => sum + (r.amount || 0), 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-secondary-Color mx-auto mb-4" />
          <p className="text-gray-600">Loading receipts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-secondary-Color">Payment Receipts</h1>
            <p className="text-gray-500 mt-1">
              Total: {filteredReceipts.length} receipt(s) | Amount: ${totalAmount.toLocaleString()}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowDateFilter(!showDateFilter)}
              className="bg-secondary-Color text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-Color transition"
            >
              <FaFilter /> {showDateFilter ? "Hide Filters" : "Show Filters"}
            </button>
            {(dateFilterType !== 'all' || searchTerm) && (
              <button
                onClick={resetFilters}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-600 transition"
              >
                <FaUndo /> Reset
              </button>
            )}
            <button
              onClick={fetchAllReceipts}
              className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600 transition"
            >
              <FaCalendar /> All Receipts
            </button>
          </div>
        </div>

        {/* Filter Section */}
        <AnimatePresence>
          {showDateFilter && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-md p-6 mb-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quick Filter</label>
                  <select
                    value={dateFilterType}
                    onChange={(e) => setDateFilterType(e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                  >
                    <option value="all">All Time</option>
                    <option value="today">Today</option>
                    <option value="week">Last 7 Days</option>
                    <option value="month">Last 30 Days</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
              </div>

              {dateFilterType === 'custom' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                    <input
                      type="date"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                    <input
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={applyDateFilter}
                      disabled={!fromDate}
                      className="w-full bg-secondary-Color text-white px-4 py-2 rounded-lg hover:bg-primary-Color transition disabled:opacity-50"
                    >
                      <FaArrowRight className="inline mr-2" /> Apply Date Range
                    </button>
                  </div>
                </div>
              )}

              {dateFilterType !== 'custom' && dateFilterType !== 'all' && (
                <div className="mb-4">
                  <button
                    onClick={applyDateFilter}
                    className="bg-secondary-Color text-white px-4 py-2 rounded-lg hover:bg-primary-Color transition"
                  >
                    Apply Filter
                  </button>
                </div>
              )}

              <div className="border-t pt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by customer name, Order ID, or Transaction ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Receipts Grid */}
        {filteredReceipts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-md">
            <FaCalendar className="text-6xl text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No receipts found</p>
            <p className="text-gray-400 text-sm mt-2">
              {dateFilterType !== 'all' ? "Try changing your date filter" : "Complete a payment to see receipts"}
            </p>
            {dateFilterType !== 'all' && (
              <button
                onClick={resetFilters}
                className="mt-4 text-secondary-Color hover:text-primary-Color transition font-semibold"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Summary Bar */}
            <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex justify-between items-center flex-wrap gap-4">
              <div>
                <span className="text-gray-600">Showing {filteredReceipts.length} receipts</span>
                {fromDate && toDate && (
                  <span className="ml-2 text-sm text-gray-500">
                    ({new Date(fromDate).toLocaleDateString()} - {new Date(toDate).toLocaleDateString()})
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-gray-600">Total Amount:</span>
                <span className="text-2xl font-bold text-green-600 ml-2">${totalAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* Receipts Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReceipts.map((item, idx) => (
                <motion.div 
                  key={item?._id || idx} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onMouseEnter={() => setShowmeBTN(item?._id)}
                  onMouseLeave={() => setShowmeBTN(null)}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 text-white text-center">
                    <FaCheckCircle className="text-4xl mx-auto mb-2" />
                    <h2 className="text-xl font-bold">Payment Successful</h2>
                  </div>
                  
                  <div className="p-6 space-y-3">
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-gray-500">Customer</span>
                      <span className="font-semibold">{item?.customerName || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-gray-500">Payment Method</span>
                      <span className="font-semibold capitalize">{item?.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-gray-500">Payment Status</span>
                      <span className="text-green-600 font-semibold">{item?.paymentStatus}</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-gray-500">Amount Paid</span>
                      <span className="text-xl font-bold text-green-600">${item?.amount}</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-gray-500">Order ID</span>
                      <span 
                        className="text-sm font-mono cursor-pointer text-secondary-Color hover:underline"
                        onClick={() => fetchSingleReceipt(item?._id)}
                      >
                        #{item?.orderId?.slice(-8)} <FaEye className="inline ml-1 text-xs" />
                      </span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-gray-500">Transaction ID</span>
                      <span className="text-sm font-mono">#{item?.transactionNo?.slice(-8)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Date & Time</span>
                      <span className="text-sm">
                        {new Date(item?.createdAt).toLocaleDateString()} <br/>
                        <span className="text-xs text-gray-400">{new Date(item?.createdAt).toLocaleTimeString()}</span>
                      </span>
                    </div>
                  </div>

                  <div className={`p-4 bg-gray-50 flex gap-3 transition-all duration-300 ${showmeBTN === item?._id ? 'flex' : 'hidden'}`}>
                    <button 
                      onClick={() => {
                        setSelectedReceipt(item);
                        setShowPrintModal(true);
                      }}
                      className="flex-1 bg-secondary-Color text-white px-4 py-2 rounded-lg hover:bg-primary-Color transition flex items-center justify-center gap-2"
                    >
                      <FaPrint /> Print
                    </button>
                    <button 
                      onClick={() => handleDownloadReceipt(item)}
                      className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition flex items-center justify-center gap-2"
                    >
                      <FaDownload /> Download
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Print Modal */}
      <AnimatePresence>
        {showPrintModal && selectedReceipt && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-secondary-Color">Print Receipt</h2>
                <button
                  onClick={() => {
                    setShowPrintModal(false);
                    setSelectedReceipt(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes size={24} />
                </button>
              </div>
              
              <div ref={printRef} className="p-6 bg-white">
                <div className="text-center border-b pb-4 mb-4">
                  <h2 className="text-3xl font-bold text-secondary-Color">🏃 Kulan Sport Store</h2>
                  <p className="text-gray-500">Official Payment Receipt</p>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="font-semibold">Receipt No:</span>
                    <span>#{selectedReceipt.orderId?.slice(-8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Transaction ID:</span>
                    <span>#{selectedReceipt.transactionNo?.slice(-8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Date:</span>
                    <span>{new Date(selectedReceipt.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Customer:</span>
                    <span>{selectedReceipt.customerName || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Payment Method:</span>
                    <span className="capitalize">{selectedReceipt.paymentMethod}</span>
                  </div>
                </div>
                
                <div className="border-t border-b py-4 my-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">Total Amount Paid:</span>
                    <span className="text-2xl font-bold text-green-600">${selectedReceipt.amount}</span>
                  </div>
                </div>
                
                <div className="text-center text-sm text-gray-500 pt-4">
                  <p>Thank you for shopping at Kulan Sport!</p>
                  <p>For inquiries: info@kulansport.com | Tel: +252 123 456 789</p>
                  <p className="mt-2">Printed on: {new Date().toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handlePrintReceipt}
                  className="flex-1 bg-secondary-Color text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary-Color transition"
                >
                  <FaPrint /> Print Receipt
                </button>
                <button
                  onClick={() => {
                    setShowPrintModal(false);
                    setSelectedReceipt(null);
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Receipt Details Modal */}
      <AnimatePresence>
        {showViewModal && viewingReceipt && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-secondary-Color">Receipt Details</h2>
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    setViewingReceipt(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes size={24} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Order Information</h3>
                  <p><strong>Order ID:</strong> {viewingReceipt.orderId?._id || viewingReceipt.orderId}</p>
                  <p><strong>Total Amount:</strong> ${viewingReceipt.amount}</p>
                  <p><strong>Payment Status:</strong> {viewingReceipt.paymentStatus}</p>
                  <p><strong>Payment Method:</strong> {viewingReceipt.paymentMethod}</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Customer Information</h3>
                  <p><strong>Name:</strong> {viewingReceipt.customerUserId?.fullName || viewingReceipt.customerName}</p>
                  <p><strong>Email:</strong> {viewingReceipt.customerUserId?.email || 'N/A'}</p>
                  <p><strong>Phone:</strong> {viewingReceipt.customerUserId?.phone || 'N/A'}</p>
                </div>
                
                {viewingReceipt.orderId?.items && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2">Items Purchased</h3>
                    {viewingReceipt.orderId.items.map((item, idx) => (
                      <div key={idx} className="border-b py-2">
                        <p><strong>Product:</strong> {item.productId?.productName || 'N/A'}</p>
                        <p><strong>Quantity:</strong> {item.quantity}</p>
                        <p><strong>Price:</strong> ${item.price}</p>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Delivery Address</h3>
                  <p><strong>Street:</strong> {viewingReceipt.orderId?.address?.street || 'N/A'}</p>
                  <p><strong>City:</strong> {viewingReceipt.orderId?.address?.city || 'N/A'}</p>
                  <p><strong>Country:</strong> {viewingReceipt.orderId?.address?.country || 'N/A'}</p>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    setViewingReceipt(null);
                  }}
                  className="flex-1 bg-secondary-Color text-white py-2 rounded-xl font-semibold"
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

export default Receipt;