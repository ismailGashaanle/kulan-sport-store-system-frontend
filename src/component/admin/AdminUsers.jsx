// component/admin/AdminUsers.jsx
import React, { useState, useEffect } from 'react';
import { 
  FaUsers, FaEdit, FaTrash, FaSearch, FaPlus, 
  FaUserPlus, FaEnvelope, FaPhone, FaUserTag,
  FaBan, FaCheckCircle, FaEye, FaTimes, FaFilter,
  FaDownload, FaPrint, FaUserGraduate, FaCalendar,
  FaIdCard, FaAddressCard, FaGenderless
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { BASE_URL } from '../../utils/constatnt';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('all'); // all, name, email, phone, id
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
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

  useEffect(() => {
    fetchUsers();
  }, []);

  // Get all users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/admin/users`, { withCredentials: true });
      setUsers(res?.data?.data || []);
    } catch (err) {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // Search users by various criteria
  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchUsers();
      return;
    }
    
    setLoading(true);
    try {
      let response = null;
      
      switch(searchType) {
        case 'email':
          response = await axios.get(`${BASE_URL}/api/v1/admin/user/email/${searchTerm}`, { withCredentials: true });
          setUsers(response?.data?.data ? [response.data.data] : []);
          break;
        case 'phone':
          response = await axios.get(`${BASE_URL}/api/v1/admin/user/phone/${searchTerm}`, { withCredentials: true });
          setUsers(response?.data?.data ? [response.data.data] : []);
          break;
        case 'id':
          response = await axios.get(`${BASE_URL}/api/v1/admin/users/${searchTerm}`, { withCredentials: true });
          setUsers(response?.data?.data ? [response.data.data] : []);
          break;
        default:
          // Search by name (local filter)
          const allUsers = await axios.get(`${BASE_URL}/api/v1/admin/users`, { withCredentials: true });
          const filtered = allUsers?.data?.data?.filter(user => 
            user.fullName?.toLowerCase().includes(searchTerm.toLowerCase())
          );
          setUsers(filtered || []);
      }
      
      if (response?.data?.message === "user not found") {
        toast.error("User not found");
        setUsers([]);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Search failed");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  // Create new user
  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!formData.password || formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    
    try {
      const response = await axios.post(`${BASE_URL}/api/v1/admin/user/createsAccounts`, formData, { withCredentials: true });
      toast.success("User created successfully");
      setShowAddModal(false);
      resetForm();
      fetchUsers();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create user");
    }
  };

  // Update user
  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`${BASE_URL}/api/v1/admin/user/update/${selectedUser._id}`, formData, { withCredentials: true });
      toast.success("User updated successfully");
      setShowEditModal(false);
      setSelectedUser(null);
      resetForm();
      fetchUsers();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update user");
    }
  };

  // Delete user by ID
  const handleDeleteUser = async (id, email) => {
    const result = await Swal.fire({
      title: 'Delete User?',
      text: `Are you sure you want to delete ${email}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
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

  // Delete user by Email
  const handleDeleteByEmail = async () => {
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

  // Toggle user status (Block/Unblock)
  const handleToggleStatus = async (id, currentStatus) => {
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

  // View user details
  const viewUserDetails = async (id) => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/admin/users/${id}`, { withCredentials: true });
      setSelectedUser(res?.data?.data);
      setShowViewModal(true);
    } catch (err) {
      toast.error("Failed to fetch user details");
    }
  };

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

  const editUser = (user) => {
    setSelectedUser(user);
    setFormData({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
      role: user.role || 'user',
      password: '',
      gender: user.gender || 'male',
      dateOfBirth: user.dateOfBirth?.split('T')[0] || '',
      photoImage: user.photoImage || ''
    });
    setShowEditModal(true);
  };

  // Filter users
  const filteredUsers = users.filter(user => {
    if (filterRole !== 'all' && user.role !== filterRole) return false;
    if (filterStatus !== 'all' && user.status !== filterStatus) return false;
    return true;
  });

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

  const exportToCSV = () => {
    const headers = ['Full Name', 'Email', 'Phone', 'Role', 'Status', 'Gender', 'Date of Birth'];
    const csvData = filteredUsers.map(user => [
      user.fullName,
      user.email,
      user.phone,
      user.role,
      user.status || 'pending',
      user.gender || 'N/A',
      user.dateOfBirth?.split('T')[0] || 'N/A'
    ]);
    
    const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users_export.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success("Export started");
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
              <h1 className="text-3xl font-bold">User Management</h1>
              <p className="text-white/80 mt-1">Complete control over all users - Create, Read, Update, Delete</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-white text-secondary-Color px-6 py-3 rounded-xl flex items-center gap-2 font-semibold hover:bg-gray-100 transition shadow-lg"
              >
                <FaUserPlus /> Add User
              </button>
              <button
                onClick={handleDeleteByEmail}
                className="bg-red-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold hover:bg-red-600 transition shadow-lg"
              >
                <FaTrash /> Delete by Email
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Total Users", value: users.length, icon: <FaUsers />, color: "from-blue-500 to-blue-600" },
            { label: "Active", value: users.filter(u => u.status === "active").length, icon: <FaCheckCircle />, color: "from-green-500 to-green-600" },
            { label: "Blocked", value: users.filter(u => u.status === "block").length, icon: <FaBan />, color: "from-red-500 to-red-600" },
            { label: "Admins", value: users.filter(u => u.role === "admin").length, icon: <FaUserGraduate />, color: "from-purple-500 to-purple-600" },
            { label: "Staff", value: users.filter(u => u.role !== "user" && u.role !== "admin").length, icon: <FaUserTag />, color: "from-orange-500 to-orange-600" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`stat-card bg-gradient-to-br ${stat.color}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className="text-3xl text-white/70">{stat.icon}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
              >
                <option value="all">Search by Name</option>
                <option value="email">Search by Email</option>
                <option value="phone">Search by Phone</option>
                <option value="id">Search by User ID</option>
              </select>
            </div>
            <div className="relative md:col-span-2">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={`Enter ${searchType === 'all' ? 'name' : searchType}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-secondary-Color text-white px-6 py-3 rounded-lg hover:bg-primary-Color transition"
            >
              Search
            </button>
          </div>
          
          <div className="flex gap-4 mt-4">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="storekeeper">Storekeeper</option>
              <option value="InventoryManager">Inventory Manager</option>
              <option value="sales_staff">Sales Staff</option>
              <option value="user">Customer</option>
            </select>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="block">Blocked</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
            
            <button
              onClick={exportToCSV}
              className="ml-auto bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600 transition"
            >
              <FaDownload /> Export CSV
            </button>
          </div>
        </div>

        {/* Users Table */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">User</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Contact</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Role</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredUsers.map((userItem, index) => (
                    <motion.tr 
                      key={userItem._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b hover:bg-gray-50 transition-all duration-200"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={userItem.photoImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(userItem.fullName)}&background=042251&color=fff`} 
                            className="w-10 h-10 rounded-full object-cover"
                            alt={userItem.fullName}
                          />
                          <div>
                            <p className="font-medium">{userItem.fullName}</p>
                            <p className="text-xs text-gray-500">ID: {userItem._id?.slice(-8)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm flex items-center gap-1"><FaEnvelope className="text-gray-400" /> {userItem.email}</p>
                        <p className="text-sm flex items-center gap-1 mt-1"><FaPhone className="text-gray-400" /> {userItem.phone}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleBadgeColor(userItem.role)}`}>
                          {userItem.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(userItem.status)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => viewUserDetails(userItem._id)}
                            className="text-blue-600 hover:text-blue-800 transition p-2 hover:bg-blue-50 rounded-lg"
                            title="View Details"
                          >
                            <FaEye />
                          </button>
                          <button
                            onClick={() => editUser(userItem)}
                            className="text-green-600 hover:text-green-800 transition p-2 hover:bg-green-50 rounded-lg"
                            title="Edit User"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleToggleStatus(userItem._id, userItem.status)}
                            className={`transition p-2 rounded-lg ${
                              userItem.status === "block" 
                                ? "text-green-600 hover:bg-green-50" 
                                : "text-orange-600 hover:bg-orange-50"
                            }`}
                            title={userItem.status === "block" ? "Activate User" : "Block User"}
                          >
                            {userItem.status === "block" ? <FaCheckCircle /> : <FaBan />}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(userItem._id, userItem.email)}
                            className="text-red-600 hover:text-red-800 transition p-2 hover:bg-red-50 rounded-lg"
                            title="Delete User"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <FaUsers className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No users found</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="mt-4 text-secondary-Color hover:text-primary-Color transition font-semibold"
              >
                + Add your first user
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Add User Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-secondary-Color">Add New User</h2>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    resetForm();
                  }}
                  className="text-gray-400 hover:text-gray-600 transition p-2"
                >
                  <FaTimes />
                </button>
              </div>
              
              <form onSubmit={handleAddUser}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      placeholder="Enter full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      placeholder="Enter email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      >
                        <option value="user">Customer</option>
                        <option value="sales_staff">Sales Staff</option>
                        <option value="storekeeper">Storekeeper</option>
                        <option value="InventoryManager">Inventory Manager</option>
                        <option value="manager">Manager</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({...formData, gender: e.target.value})}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image URL</label>
                    <input
                      type="text"
                      placeholder="https://example.com/avatar.jpg"
                      value={formData.photoImage}
                      onChange={(e) => setFormData({...formData, photoImage: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
                    <input
                      type="password"
                      placeholder="Enter password (min 6 characters)"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      required
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 mt-6">
                  <button type="submit" className="flex-1 bg-gradient-to-r from-secondary-Color to-primary-Color text-white py-3 rounded-xl font-semibold transition-all">
                    Create User
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      resetForm();
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View User Modal */}
      <AnimatePresence>
        {showViewModal && selectedUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-secondary-Color">User Details</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition p-2"
                >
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
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="font-medium">{selectedUser.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaPhone className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="font-medium">{selectedUser.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaIdCard className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">User ID</p>
                    <p className="font-mono text-sm">{selectedUser._id}</p>
                  </div>
                </div>
                {selectedUser.gender && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <FaGenderless className="text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Gender</p>
                      <p className="font-medium capitalize">{selectedUser.gender}</p>
                    </div>
                  </div>
                )}
                {selectedUser.dateOfBirth && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <FaCalendar className="text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Date of Birth</p>
                      <p className="font-medium">{new Date(selectedUser.dateOfBirth).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaUserTag className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Status</p>
                    <p className={`font-medium ${selectedUser.status === "active" ? "text-green-600" : "text-red-600"}`}>
                      {selectedUser.status || "pending"}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    editUser(selectedUser);
                  }}
                  className="flex-1 bg-green-500 text-white py-2 rounded-xl font-semibold hover:bg-green-600 transition flex items-center justify-center gap-2"
                >
                  <FaEdit /> Edit
                </button>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="flex-1 bg-secondary-Color text-white py-2 rounded-xl font-semibold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit User Modal */}
      <AnimatePresence>
        {showEditModal && selectedUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-secondary-Color">Edit User</h2>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedUser(null);
                    resetForm();
                  }}
                  className="text-gray-400 hover:text-gray-600 transition p-2"
                >
                  <FaTimes />
                </button>
              </div>
              
              <form onSubmit={handleUpdateUser}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      >
                        <option value="user">Customer</option>
                        <option value="sales_staff">Sales Staff</option>
                        <option value="storekeeper">Storekeeper</option>
                        <option value="InventoryManager">Inventory Manager</option>
                        <option value="manager">Manager</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({...formData, gender: e.target.value})}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image URL</label>
                    <input
                      type="text"
                      placeholder="https://example.com/avatar.jpg"
                      value={formData.photoImage}
                      onChange={(e) => setFormData({...formData, photoImage: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password (leave blank to keep current)</label>
                    <input
                      type="password"
                      placeholder="Enter new password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary-Color outline-none"
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 mt-6">
                  <button type="submit" className="flex-1 bg-gradient-to-r from-secondary-Color to-primary-Color text-white py-3 rounded-xl font-semibold transition-all">
                    Update User
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setSelectedUser(null);
                      resetForm();
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminUsers;