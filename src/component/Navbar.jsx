// component/Navbar.jsx
import React, { useState, useCallback, useEffect } from "react";
import { Image_Logo } from "../utils/constatnt";
import { NavLink, useNavigate } from "react-router-dom";
import useLogout from "../Hooks/useLogout";
import { FaShoppingCart, FaSearch, FaUser, FaChevronDown } from "react-icons/fa";
import { useSelector } from "react-redux";
import { IoMdLogOut } from "react-icons/io";
import useSearchProducts from "../Hooks/useSearchProducts";

function Navbar() {
    const user = useSelector((store) => store?.user);
    const create_Order = useSelector((store) => store?.create_Order || []);
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [showDashboardMenu, setShowDashboardMenu] = useState(false);
    const logoutHandle = useLogout();
    const searchProduct = useSearchProducts();

    const handleSearch = useCallback(async (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            await searchProduct(searchTerm);
        }
    }, [searchTerm, searchProduct]);

    const getCartCount = () => {
        if (!create_Order || create_Order.length === 0) return 0;
        return create_Order.reduce((total, order) => {
            return total + (order.items?.length || 0);
        }, 0);
    };

    const getDashboardLink = () => {
        if (!user) return "/login";
        switch (user?.role) {
            case "user":
                return "/dashboard/customer";
            case "admin":
                return "/dashboard/admin";
            case "storekeeper":
                return "/dashboard/storekeeper";
            case "InventoryManager":
                return "/dashboard/inventory";
            case "sales_staff":
                return "/dashboard/sales";
            case "manager":
                return "/dashboard/manager";
            default:
                return "/";
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <NavLink to="/" className="flex items-center gap-3">
                        <img className="w-12 h-12 rounded-full object-cover" src={Image_Logo} alt="Kulan Sport" />
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-bold">
                                <span className="text-[var(--secondary-Color)]">Kulan</span>
                                <span className="text-[var(--primary-Color)]"> Sport</span>
                            </h1>
                        </div>
                    </NavLink>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <NavLink to="/" className={({ isActive }) => 
                            isActive ? "text-[var(--primary-Color)] font-bold" : "hover:text-[var(--primary-Color)] transition"
                        }>Home</NavLink>
                        
                        <NavLink to="/products" className={({ isActive }) => 
                            isActive ? "text-[var(--primary-Color)] font-bold" : "hover:text-[var(--primary-Color)] transition"
                        }>Products</NavLink>
                        
                        {user && (
                            <div className="relative">
                                <button
                                    onClick={() => setShowDashboardMenu(!showDashboardMenu)}
                                    className="flex items-center gap-1 hover:text-[var(--primary-Color)] transition"
                                >
                                    Dashboard <FaChevronDown className="text-xs" />
                                </button>
                                {showDashboardMenu && (
                                    <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg w-48 z-50 border">
                                        <NavLink 
                                            to={getDashboardLink()} 
                                            className="block px-4 py-2 hover:bg-gray-100 rounded-t-lg"
                                            onClick={() => setShowDashboardMenu(false)}
                                        >
                                            My Dashboard
                                        </NavLink>
                                        <NavLink 
                                            to="/profile" 
                                            className="block px-4 py-2 hover:bg-gray-100"
                                            onClick={() => setShowDashboardMenu(false)}
                                        >
                                            Profile
                                        </NavLink>
                                        <NavLink 
                                            to="/Receipt" 
                                            className="block px-4 py-2 hover:bg-gray-100 rounded-b-lg"
                                            onClick={() => setShowDashboardMenu(false)}
                                        >
                                            Receipts
                                        </NavLink>
                                    </div>
                                )}
                            </div>
                        )}
                        
                        {!user && (
                            <>
                                <NavLink to="/about" className="hover:text-[var(--primary-Color)] transition">About</NavLink>
                                <NavLink to="/contact" className="hover:text-[var(--primary-Color)] transition">Contact</NavLink>
                            </>
                        )}
                    </div>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-transparent outline-none px-2 text-sm w-64"
                        />
                        <button type="submit">
                            <FaSearch className="text-gray-500 hover:text-[var(--secondary-Color)] cursor-pointer" />
                        </button>
                    </form>

                    {/* Right Section */}
                    <div className="flex items-center gap-4">
                        {user && (
                            <NavLink to="/cart" className="relative">
                                <FaShoppingCart className="text-2xl text-[var(--secondary-Color)]" />
                                {getCartCount() > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                        {getCartCount()}
                                    </span>
                                )}
                            </NavLink>
                        )}

                        {!user ? (
                            <div className="flex gap-2">
                                <NavLink to="/login">
                                    <button className="border border-[var(--secondary-Color)] px-4 py-1.5 rounded-lg hover:bg-[var(--secondary-Color)] hover:text-white transition">
                                        Login
                                    </button>
                                </NavLink>
                                <NavLink to="/signup">
                                    <button className="bg-[var(--primary-Color)] text-white px-4 py-1.5 rounded-lg hover:bg-[var(--secondary-Color)] transition">
                                        Sign Up
                                    </button>
                                </NavLink>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <span className="text-sm hidden md:inline capitalize">
                                    {user?.fullName?.split(" ")[0]}
                                </span>
                                <span className="text-xs hidden lg:inline bg-gray-100 px-2 py-1 rounded-full">
                                    {user?.role}
                                </span>
                                <NavLink to="/profile">
                                    <img 
                                        src={user?.photoImage || "https://via.placeholder.com/40"} 
                                        className="w-8 h-8 rounded-full ring-1 ring-gray-300 object-cover"
                                        alt="profile"
                                    />
                                </NavLink>
                                <button 
                                    onClick={logoutHandle} 
                                    className="text-red-500 hover:text-red-600 transition"
                                    title="Logout"
                                >
                                    <IoMdLogOut className="text-xl" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;