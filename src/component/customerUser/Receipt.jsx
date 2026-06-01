// component/customerUser/Receipt.jsx
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import useReceipt from '../../Hooks/useReceipt';
import { FaCheckCircle, FaPrint, FaDownload, FaShare } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Receipt = () => {
  const [showmeBTN, setShowmeBTN] = useState(null);
  const getALLpaymentPaid = useReceipt();
  const paymentpaid = useSelector((store) => store?.paymentpaid);

  useEffect(() => {
    getALLpaymentPaid();
  }, []);

  if (!paymentpaid || paymentpaid.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="bg-gray-100 p-6 rounded-full inline-flex mb-4">
            <FaCheckCircle className="text-6xl text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Receipts Found</h2>
          <p className="text-gray-600">You haven't made any payments yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-secondary-Color mb-6">Payment Receipts</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paymentpaid?.map((item, idx) => (
            <motion.div 
              key={item?._id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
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
                  <span className="font-semibold">{item?.customerName}</span>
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
                  <span className="text-sm font-mono">{item?.orderId?.slice(-8)}</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-gray-500">Transaction ID</span>
                  <span className="text-sm font-mono">{item?.transactionNo?.slice(-8)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Date</span>
                  <span className="text-sm">{new Date(item?.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className={`p-4 bg-gray-50 flex gap-3 transition-all duration-300 ${showmeBTN === item?._id ? 'block' : 'hidden'}`}>
                <button 
                  onClick={() => window.print()}
                  className="flex-1 bg-secondary-Color text-white px-4 py-2 rounded-lg hover:bg-primary-Color transition flex items-center justify-center gap-2"
                >
                  <FaPrint /> Print
                </button>
                <button className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition flex items-center justify-center gap-2">
                  <FaDownload /> Download
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Receipt;