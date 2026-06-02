// App.jsx
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import AppStore from './redux/AppStore'
import Body from './component/Body'
import Home from './pages/Home'
import ProductList from './component/ProductList'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './component/Login'
import SignUp from './component/SignUp'
import Profile from './component/Profile'
import Cart from './component/customerUser/Cart'
import ProductDetails from './component/ProductDetails'
import Receipt from './component/customerUser/Receipt'
import ProtectedRoute from './component/ProtectedRoute'

// Dashboard Imports
import CustomerDashboard from './component/dashboards/CustomerDashboard'
import AdminDashboard from './component/dashboards/AdminDashboard'
import StorekeeperDashboard from './component/dashboards/StorekeeperDashboard'
import InventoryManagerDashboard from './component/dashboards/InventoryManagerDashboard'
import SalesStaffDashboard from './component/dashboards/SalesStaffDashboard'
import ManagerDashboard from './component/dashboards/ManagerDashboard'

// Admin Components
import AdminUsers from './component/admin/AdminUsers'
import ReportsAnalytics from './component/admin/ReportsAnalytics'  // ← ADD THIS IMPORT

import Offline from './component/Offline'



function App() {
  return (
    <Provider store={AppStore}>
      <BrowserRouter>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
              fontFamily: 'Poppins, sans-serif'
            }
          }}
        />
        <Routes>
           <Route path="/offline" element={<Offline />} />
          <Route path="/" element={<Body />}>
            <Route index element={<Home />} />
           
            <Route path="products" element={<ProductList />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<SignUp />} />
            <Route path="cart" element={<Cart />} />
            <Route path="productdeatils" element={<ProductDetails />} />
            <Route path="profile" element={<Profile />} />
            <Route path="Receipt" element={<Receipt />} />

            {/* Customer Dashboard */}
            <Route path="dashboard/customer" element={
              <ProtectedRoute allowedRoles={["user"]}>
                <CustomerDashboard />
              </ProtectedRoute>
            } />
            
            {/* Admin Dashboard and Admin Routes */}
            <Route path="dashboard/admin" element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            {/* Admin Management Routes */}
            <Route path="admin/dashboard" element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="admin/users" element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminUsers />
              </ProtectedRoute>
            } />
            
            {/* ADD THIS REPORTS ROUTE 👇 */}
            <Route path="admin/reports" element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ReportsAnalytics />
              </ProtectedRoute>
            } />
            
            {/* Other Dashboard Routes */}
            <Route path="dashboard/storekeeper" element={
              <ProtectedRoute allowedRoles={["storekeeper"]}>
                <StorekeeperDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="dashboard/inventory" element={
              <ProtectedRoute allowedRoles={["InventoryManager", "admin"]}>
                <InventoryManagerDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="dashboard/sales" element={
              <ProtectedRoute allowedRoles={["sales_staff", "admin"]}>
                <SalesStaffDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="dashboard/manager" element={
              <ProtectedRoute allowedRoles={["manager", "admin"]}>
                <ManagerDashboard />
              </ProtectedRoute>
            } />
          </Route>
          
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-primary-Color mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-6">Page not found</p>
                <a href="/" className="btn-primary inline-block">Go Home</a>
              </div>
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App