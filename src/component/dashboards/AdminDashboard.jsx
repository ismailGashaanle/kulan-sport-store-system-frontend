// // component/dashboards/AdminDashboard.jsx
// import React, { useState, useEffect } from 'react';
// import { useSelector } from 'react-redux';
// import { 
//   FaUsers, FaBoxes, FaChartLine, FaMoneyBill, 
//   FaShoppingCart, FaUserPlus, FaCog, FaTruck,
//   FaStore, FaFileAlt, FaBell, FaShieldAlt,
//   FaClock
// } from 'react-icons/fa';
// import { motion } from 'framer-motion';
// import axios from 'axios';
// import { BASE_URL } from '../../utils/constatnt';
// import toast from 'react-hot-toast';

// const AdminDashboard = () => {
//   const user = useSelector((store) => store?.user);
//   const [stats, setStats] = useState({
//     totalUsers: 0,
//     totalProducts: 0,
//     totalOrders: 0,
//     totalRevenue: 0,
//     pendingOrders: 0,
//     lowStock: 0
//   });
//   const [recentUsers, setRecentUsers] = useState([]);
//   const [recentOrders, setRecentOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       // Try to fetch data with error handling for each endpoint
//       let usersData = { count: 0, data: [] };
//       let productsData = { data: [] };
//       let ordersData = { data: [] };

//       try {
//         const usersRes = await axios.get(`${BASE_URL}/api/v1/admin/users`, { withCredentials: true });
//         usersData = usersRes?.data || { count: 0, data: [] };
//       } catch (err) {
//         console.error("Users API error:", err?.response?.status);
//         toast.error("Failed to fetch users data");
//       }

//       try {
//         const productsRes = await axios.get(`${BASE_URL}/api/v1/stockKeeper/GetProducts`, { withCredentials: true });
//         productsData = productsRes?.data || { data: [] };
//       } catch (err) {
//         console.error("Products API error:", err?.response?.status);
//         toast.error("Failed to fetch products data");
//       }

//       try {
//         const ordersRes = await axios.get(`${BASE_URL}/api/v1/orders/payment/paid`, { withCredentials: true });
//         ordersData = ordersRes?.data || { data: [] };
//       } catch (err) {
//         console.error("Orders API error:", err?.response?.status);
//         toast.error("Failed to fetch orders data");
//       }

//       const products = productsData?.data || [];
//       const orders = ordersData?.data || [];

//       setStats({
//         totalUsers: usersData?.count || 0,
//         totalProducts: products.length,
//         totalOrders: orders.length,
//         totalRevenue: orders.reduce((sum, o) => sum + (o?.totalAmount || 0), 0),
//         pendingOrders: orders.filter(o => o?.paymentStatus === "pending").length,
//         lowStock: products.filter(p => p.quantity < 10 && p.quantity > 0).length
//       });
//       setRecentUsers(usersData?.data?.slice(0, 5) || []);
//       setRecentOrders(orders.slice(0, 5));
//     } catch (err) {
//       console.error("Dashboard error:", err);
//       toast.error("Failed to load dashboard data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const adminSections = [
//     { title: "User Management", icon: <FaUsers />, description: "Manage all users", link: "/admin/users", color: "from-blue-500 to-blue-600" },
//     { title: "Product Management", icon: <FaBoxes />, description: "Add/edit products", link: "/admin/products", color: "from-green-500 to-green-600" },
//     { title: "Order Management", icon: <FaShoppingCart />, description: "Track all orders", link: "/admin/orders", color: "from-purple-500 to-purple-600" },
//     { title: "Inventory Overview", icon: <FaChartLine />, description: "Stock levels", link: "/dashboard/inventory", color: "from-yellow-500 to-yellow-600" },
//     { title: "Sales Reports", icon: <FaMoneyBill />, description: "View sales analytics", link: "/admin/sales", color: "from-red-500 to-red-600" },
//     { title: "Staff Management", icon: <FaUserPlus />, description: "Manage staff roles", link: "/admin/staff", color: "from-indigo-500 to-indigo-600" },
//     { title: "System Settings", icon: <FaCog />, description: "Configure system", link: "/admin/settings", color: "from-gray-500 to-gray-600" },
//     { title: "Delivery Tracking", icon: <FaTruck />, description: "Track deliveries", link: "/admin/delivery", color: "from-orange-500 to-orange-600" }
//   ];

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary-Color"></div>
//       </div>
//     );
//   }

//   // Helper function to get color classes
//   const getStatColor = (color) => {
//     const colors = {
//       blue: "from-blue-500 to-blue-600",
//       green: "from-green-500 to-green-600",
//       purple: "from-purple-500 to-purple-600",
//       yellow: "from-yellow-500 to-yellow-600",
//       orange: "from-orange-500 to-orange-600",
//       red: "from-red-500 to-red-600"
//     };
//     return colors[color] || colors.blue;
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <motion.div 
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-gradient-to-r from-secondary-Color to-primary-Color rounded-2xl p-8 text-white mb-8 shadow-lg"
//         >
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold">Admin Dashboard</h1>
//               <p className="text-white/80 mt-1">Welcome back, {user?.fullName?.split(" ")[0] || "Admin"}. Manage your store efficiently.</p>
//             </div>
//             <div className="bg-white/20 p-3 rounded-full">
//               <FaShieldAlt className="text-3xl" />
//             </div>
//           </div>
//         </motion.div>

//         {/* Stats Overview */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
//           {[
//             { label: "Total Users", value: stats.totalUsers, icon: <FaUsers />, color: "blue" },
//             { label: "Products", value: stats.totalProducts, icon: <FaBoxes />, color: "green" },
//             { label: "Total Orders", value: stats.totalOrders, icon: <FaShoppingCart />, color: "purple" },
//             { label: "Revenue", value: `$${stats.totalRevenue.toLocaleString()}`, icon: <FaMoneyBill />, color: "yellow" },
//             { label: "Pending", value: stats.pendingOrders, icon: <FaClock />, color: "orange" },
//             { label: "Low Stock", value: stats.lowStock, icon: <FaChartLine />, color: "red" }
//           ].map((stat, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: idx * 0.05 }}
//               className={`stat-card bg-gradient-to-br ${getStatColor(stat.color)}`}
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-white/80 text-sm">{stat.label}</p>
//                   <p className="text-2xl font-bold mt-1">{stat.value}</p>
//                 </div>
//                 <div className="text-3xl text-white/70">{stat.icon}</div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Quick Actions Grid */}
//         <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {adminSections.map((section, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.05 }}
//               className="dashboard-card cursor-pointer group"
//               onClick={() => window.location.href = section.link}
//             >
//               <div className={`bg-gradient-to-br ${section.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition`}>
//                 {section.icon}
//               </div>
//               <h3 className="font-semibold text-lg">{section.title}</h3>
//               <p className="text-gray-500 text-sm mt-1">{section.description}</p>
//             </motion.div>
//           ))}
//         </div>

//         {/* Recent Activity */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Recent Users */}
//           <motion.div 
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             className="bg-white rounded-2xl shadow-md p-6"
//           >
//             <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//               <FaUsers className="text-secondary-Color" />
//               Recent Users
//             </h2>
//             {recentUsers.length === 0 ? (
//               <p className="text-gray-500 text-center py-4">No users found</p>
//             ) : (
//               <div className="space-y-3">
//                 {recentUsers.map((userItem, idx) => (
//                   <div key={idx} className="flex justify-between items-center border-b pb-3 hover:bg-gray-50 p-2 rounded-lg transition">
//                     <div>
//                       <p className="font-semibold">{userItem?.fullName || "Unknown"}</p>
//                       <p className="text-sm text-gray-500">{userItem?.email || "No email"}</p>
//                     </div>
//                     <span className="px-2 py-1 bg-gray-100 rounded-full text-xs capitalize">{userItem?.role || "user"}</span>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </motion.div>

//           {/* Recent Orders */}
//           <motion.div 
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             className="bg-white rounded-2xl shadow-md p-6"
//           >
//             <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//               <FaShoppingCart className="text-secondary-Color" />
//               Recent Orders
//             </h2>
//             {recentOrders.length === 0 ? (
//               <p className="text-gray-500 text-center py-4">No orders found</p>
//             ) : (
//               <div className="space-y-3">
//                 {recentOrders.map((order, idx) => (
//                   <div key={idx} className="flex justify-between items-center border-b pb-3 hover:bg-gray-50 p-2 rounded-lg transition">
//                     <div>
//                       <p className="font-semibold">Order #{order?._id?.slice(-8) || "N/A"}</p>
//                       <p className="text-sm text-gray-500">${order?.totalAmount?.toFixed(2) || "0.00"}</p>
//                     </div>
//                     <span className={`px-2 py-1 rounded-full text-xs ${
//                       order?.paymentStatus === "paid" 
//                         ? "bg-green-100 text-green-600" 
//                         : "bg-yellow-100 text-yellow-600"
//                     }`}>
//                       {order?.paymentStatus || "pending"}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;




 // component/dashboards/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { 
  FaUsers, FaBoxes, FaChartLine, FaMoneyBill, 
  FaShoppingCart, FaUserPlus, FaCog, FaTruck,
  FaStore, FaFileAlt, FaBell, FaShieldAlt,
  FaClock, FaEye, FaEdit, FaTrash, FaBan,
  FaCheckCircle, FaSearch, FaEnvelope, FaPhone,
  FaIdCard, FaUserTag, FaPlus, FaTimes, FaSave
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { BASE_URL } from '../../utils/constatnt';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';

// Define adminSections OUTSIDE the component or at the top
const adminSections = [
  { title: "User Management", icon: <FaUsers />, description: "Manage all users", link: "/admin/users", color: "from-blue-500 to-blue-600" },
  { title: "Product Management", icon: <FaBoxes />, description: "Add/edit products", link: "/admin/products", color: "from-green-500 to-green-600" },
  { title: "Order Management", icon: <FaShoppingCart />, description: "Track all orders", link: "/admin/orders", color: "from-purple-500 to-purple-600" },
  { title: "Inventory Overview", icon: <FaChartLine />, description: "Stock levels", link: "/dashboard/inventory", color: "from-yellow-500 to-yellow-600" },
  { title: "Sales Reports", icon: <FaMoneyBill />, description: "View sales analytics", link: "/admin/sales", color: "from-red-500 to-red-600" },
  { title: "Staff Management", icon: <FaUserPlus />, description: "Manage staff roles", link: "/admin/staff", color: "from-indigo-500 to-indigo-600" },
  { title: "System Settings", icon: <FaCog />, description: "Configure system", link: "/admin/settings", color: "from-gray-500 to-gray-600" },
  { title: "Delivery Tracking", icon: <FaTruck />, description: "Track deliveries", link: "/admin/delivery", color: "from-orange-500 to-orange-600" },
  { title: "Reports & Analytics", icon: <FaChartLine />, description: "View reports and analytics", link: "/admin/reports", color: "from-teal-500 to-teal-600" },
];

const AdminDashboard = () => {
  const user = useSelector((store) => store?.user);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Dashboard Stats
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    lowStock: 0,
    activeUsers: 0,
    blockedUsers: 0,
    totalAdmins: 0,
    totalStaff: 0
  });
  
  // Users Management
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('name');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  
  // Orders Management
  const [orders, setOrders] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  
  // Products Management
  const [products, setProducts] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  
  // Form Data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'user',
    password: '',
    gender: 'male',
    dateOfBirth: '',
    photoImage: ''
  });

  // Fetch all dashboard data
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    await Promise.all([
      fetchUsers(),
      fetchProducts(),
      fetchOrders()
    ]);
    setLoading(false);
  };

  // ==================== USER APIs ====================
  
  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/admin/users`, { withCredentials: true });
      const usersData = res?.data?.data || [];
      setUsers(usersData);
      
      setStats(prev => ({
        ...prev,
        totalUsers: usersData.length,
        activeUsers: usersData.filter(u => u.status === 'active').length,
        blockedUsers: usersData.filter(u => u.status === 'block').length,
        totalAdmins: usersData.filter(u => u.role === 'admin').length,
        totalStaff: usersData.filter(u => u.role !== 'user' && u.role !== 'admin').length
      }));
      
      return usersData;
    } catch (err) {
      console.error("Fetch users error:", err);
      toast.error("Failed to fetch users");
      return [];
    }
  };

  const fetchUserById = async (id) => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/admin/users/${id}`, { withCredentials: true });
      return res?.data?.data;
    } catch (err) {
      toast.error("Failed to fetch user details");
      return null;
    }
  };

  const searchUserByEmail = async (email) => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/admin/user/email/${email}`, { withCredentials: true });
      if (res?.data?.data) {
        setUsers([res.data.data]);
        toast.success("User found");
      } else {
        toast.error("User not found");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "User not found");
      setUsers([]);
    }
  };

  const searchUserByPhone = async (phone) => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/admin/user/phone/${phone}`, { withCredentials: true });
      if (res?.data?.data) {
        setUsers([res.data.data]);
        toast.success("User found");
      } else {
        toast.error("User not found");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "User not found");
      setUsers([]);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!formData.password || formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    
    try {
      await axios.post(`${BASE_URL}/api/v1/admin/user/createsAccounts`, formData, { withCredentials: true });
      toast.success("User created successfully");
      setShowAddUserModal(false);
      resetForm();
      fetchUsers();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create user");
    }
  };

  const handleDeleteUserById = async (id, email) => {
    const result = await Swal.fire({
      title: 'Delete User?',
      text: `Are you sure you want to delete ${email}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });
    
    if (result.isConfirmed) {
      try {
        await axios.delete(`${BASE_URL}/api/v1/admin/user/deletedUser/id/${id}`, { withCredentials: true });
        toast.success("User deleted successfully");
        fetchUsers();
        Swal.fire('Deleted!', 'User has been deleted.', 'success');
      } catch (err) {
        toast.error("Failed to delete user");
      }
    }
  };

  const handleDeleteUserByEmail = async () => {
    const { value: email } = await Swal.fire({
      title: 'Delete User by Email',
      input: 'email',
      inputLabel: 'Enter user email address',
      inputPlaceholder: 'user@example.com',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Delete'
    });
    
    if (email) {
      try {
        await axios.delete(`${BASE_URL}/api/v1/admin/user/deletedUser/email/${email}`, { withCredentials: true });
        toast.success("User deleted successfully");
        fetchUsers();
        Swal.fire('Deleted!', `User with email ${email} has been deleted.`, 'success');
      } catch (err) {
        toast.error(err?.response?.data?.message || "Failed to delete user");
      }
    }
  };

  const handleToggleUserStatus = async (id, currentStatus) => {
    const action = currentStatus === "block" ? "activate" : "block";
    const result = await Swal.fire({
      title: `${action.charAt(0).toUpperCase() + action.slice(1)} User?`,
      text: `Are you sure you want to ${action} this user?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: currentStatus === "block" ? '#28a745' : '#dc3545',
      confirmButtonText: `Yes, ${action} it!`
    });
    
    if (result.isConfirmed) {
      try {
        const newStatus = currentStatus === "block" ? "active" : "block";
        await axios.patch(`${BASE_URL}/api/v1/admin/user/id/${id}/${newStatus}`, {}, { withCredentials: true });
        toast.success(`User ${newStatus === "block" ? "blocked" : "activated"} successfully`);
        fetchUsers();
      } catch (err) {
        toast.error("Failed to update user status");
      }
    }
  };

  // ==================== PRODUCTS APIs ====================
  
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/stockKeeper/GetProducts`, { withCredentials: true });
      const productsData = res?.data?.data || [];
      setProducts(productsData);
      setLowStockProducts(productsData.filter(p => p.quantity < 10 && p.quantity > 0));
      
      setStats(prev => ({
        ...prev,
        totalProducts: productsData.length,
        lowStock: productsData.filter(p => p.quantity < 10 && p.quantity > 0).length
      }));
    } catch (err) {
      console.error("Fetch products error:", err);
      toast.error("Failed to fetch products");
    }
  };

  // ==================== ORDERS APIs ====================
  
  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/orders/payment/paid`, { withCredentials: true });
      const ordersData = res?.data?.data || [];
      setOrders(ordersData);
      setRecentOrders(ordersData.slice(0, 5));
      
      setStats(prev => ({
        ...prev,
        totalOrders: ordersData.length,
        totalRevenue: ordersData.reduce((sum, o) => sum + (o?.totalAmount || 0), 0),
        pendingOrders: ordersData.filter(o => o?.paymentStatus === "pending").length
      }));
    } catch (err) {
      console.error("Fetch orders error:", err);
      toast.error("Failed to fetch orders");
    }
  };

  // ==================== HELPER FUNCTIONS ====================
  
  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      role: 'user',
      password: '',
      gender: 'male',
      dateOfBirth: '',
      photoImage: ''
    });
  };

  const viewUserDetails = async (id) => {
    const userData = await fetchUserById(id);
    if (userData) {
      setSelectedUser(userData);
      setShowUserModal(true);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchUsers();
      return;
    }
    
    if (searchType === 'email') {
      await searchUserByEmail(searchTerm);
    } else if (searchType === 'phone') {
      await searchUserByPhone(searchTerm);
    } else {
      const allUsers = await fetchUsers();
      const filtered = allUsers.filter(u => 
        u.fullName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setUsers(filtered);
    }
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      admin: "bg-red-100 text-red-700",
      manager: "bg-purple-100 text-purple-700",
      storekeeper: "bg-green-100 text-green-700",
      InventoryManager: "bg-blue-100 text-blue-700",
      sales_staff: "bg-orange-100 text-orange-700",
      user: "bg-gray-100 text-gray-700"
    };
    return colors[role] || colors.user;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { class: "bg-green-100 text-green-700", text: "Active" },
      block: { class: "bg-red-100 text-red-700", text: "Blocked" },
      inactive: { class: "bg-yellow-100 text-yellow-700", text: "Inactive" },
      pending: { class: "bg-orange-100 text-orange-700", text: "Pending" }
    };
    const config = statusConfig[status] || statusConfig.inactive;
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${config.class}`}>{config.text}</span>;
  };

  const filteredUsers = users.filter(user => {
    if (filterRole !== 'all' && user.role !== filterRole) return false;
    if (filterStatus !== 'all' && user.status !== filterStatus) return false;
    return true;
  });

  // Helper function to get color classes
  const getStatColor = (color) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600",
      purple: "from-purple-500 to-purple-600",
      yellow: "from-yellow-500 to-yellow-600",
      orange: "from-orange-500 to-orange-600",
      red: "from-red-500 to-red-600",
      indigo: "from-indigo-500 to-indigo-600",
      teal: "from-teal-500 to-teal-600",
      pink: "from-pink-500 to-pink-600"
    };
    return colors[color] || colors.blue;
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
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-white/80 mt-1">Welcome back, {user?.fullName?.split(" ")[0] || "Admin"}! Full control over your store.</p>
            </div>
            <div className="flex gap-3">
              <div className="bg-white/20 p-3 rounded-full">
                <FaShieldAlt className="text-3xl" />
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <FaBell className="text-3xl" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions Grid */}
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {adminSections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="dashboard-card cursor-pointer group"
              onClick={() => window.location.href = section.link}
            >
              <div className={`bg-gradient-to-br ${section.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition`}>
                {section.icon}
              </div>
              <h3 className="font-semibold text-lg">{section.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{section.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaUsers className="text-secondary-Color" />
              Recent Users
            </h2>
            {users.slice(0, 5).length === 0 ? (
              <p className="text-gray-500 text-center py-4">No users found</p>
            ) : (
              <div className="space-y-3">
                {users.slice(0, 5).map((userItem) => (
                  <div key={userItem._id} className="flex justify-between items-center border-b pb-3 hover:bg-gray-50 p-2 rounded-lg transition">
                    <div>
                      <p className="font-semibold">{userItem?.fullName}</p>
                      <p className="text-sm text-gray-500">{userItem?.email}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs capitalize ${getRoleBadgeColor(userItem?.role)}`}>
                        {userItem?.role}
                      </span>
                      {getStatusBadge(userItem?.status)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Recent Orders */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaShoppingCart className="text-secondary-Color" />
              Recent Orders
            </h2>
            {recentOrders.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No orders found</p>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order._id} className="flex justify-between items-center border-b pb-3 hover:bg-gray-50 p-2 rounded-lg transition">
                    <div>
                      <p className="font-semibold">Order #{order?._id?.slice(-8)}</p>
                      <p className="text-sm text-gray-500">${order?.totalAmount?.toFixed(2)}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      order?.paymentStatus === "paid" 
                        ? "bg-green-100 text-green-600" 
                        : "bg-yellow-100 text-yellow-600"
                    }`}>
                      {order?.paymentStatus || "pending"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* View User Modal */}
      <AnimatePresence>
        {showUserModal && selectedUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-secondary-Color">User Details</h2>
                <button onClick={() => setShowUserModal(false)} className="text-gray-400 hover:text-gray-600">
                  <FaTimes />
                </button>
              </div>
              
              <div className="text-center mb-6">
                <img 
                  src={selectedUser.photoImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedUser.fullName)}&background=042251&color=fff&size=100`} 
                  className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-secondary-Color"
                  alt={selectedUser.fullName}
                />
                <h3 className="text-xl font-bold mt-3">{selectedUser.fullName}</h3>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-2 ${getRoleBadgeColor(selectedUser.role)}`}>
                  {selectedUser.role}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaEnvelope className="text-gray-400" />
                  <div><p className="text-xs text-gray-500">Email</p><p className="font-medium">{selectedUser.email}</p></div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaPhone className="text-gray-400" />
                  <div><p className="text-xs text-gray-500">Phone</p><p className="font-medium">{selectedUser.phone}</p></div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaIdCard className="text-gray-400" />
                  <div><p className="text-xs text-gray-500">User ID</p><p className="font-mono text-sm">{selectedUser._id}</p></div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaUserTag className="text-gray-400" />
                  <div><p className="text-xs text-gray-500">Status</p><p className={`font-medium ${selectedUser.status === "active" ? "text-green-600" : "text-red-600"}`}>
                    {selectedUser.status || "pending"}
                  </p></div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowUserModal(false)} className="flex-1 bg-secondary-Color text-white py-2 rounded-xl font-semibold">Close</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add User Modal */}
      <AnimatePresence>
        {showAddUserModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-secondary-Color">Add New User</h2>
                <button onClick={() => { setShowAddUserModal(false); resetForm(); }} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
              </div>
              <form onSubmit={handleCreateUser}>
                <div className="space-y-4">
                  <input type="text" placeholder="Full Name *" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none" required />
                  <input type="email" placeholder="Email *" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none" required />
                  <input type="tel" placeholder="Phone *" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none" required />
                  <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none">
                    <option value="user">Customer</option>
                    <option value="sales_staff">Sales Staff</option>
                    <option value="storekeeper">Storekeeper</option>
                    <option value="InventoryManager">Inventory Manager</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                  <input type="password" placeholder="Password (min 6 chars) *" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none" required />
                  <select value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <input type="date" value={formData.dateOfBirth} onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none" />
                  <input type="text" placeholder="Profile Image URL" value={formData.photoImage} onChange={(e) => setFormData({...formData, photoImage: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none" />
                </div>
                <div className="flex gap-3 mt-6">
                  <button type="submit" className="flex-1 bg-gradient-to-r from-secondary-Color to-primary-Color text-white py-3 rounded-xl font-semibold">Create User</button>
                  <button type="button" onClick={() => { setShowAddUserModal(false); resetForm(); }} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold">Cancel</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;