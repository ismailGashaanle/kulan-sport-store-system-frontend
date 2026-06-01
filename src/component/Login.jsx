// component/Login.jsx
import React, { useEffect, useState } from 'react'
import { MdEmail } from 'react-icons/md'
import { RiLockPasswordFill } from 'react-icons/ri'
import { FaUserShield, FaSignInAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Swal from 'sweetalert2'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { BASE_URL } from '../utils/constatnt'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../redux/UserSlice'

function Login() {
    const user = useSelector((store) => store?.user)
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (user) {
            // Redirect based on role
            const role = user?.role;
            if (role === "user") navigate("/dashboard/customer");
            else if (role === "admin") navigate("/dashboard/admin");
            else if (role === "storekeeper") navigate("/dashboard/storekeeper");
            else if (role === "InventoryManager") navigate("/dashboard/inventory");
            else if (role === "sales_staff") navigate("/dashboard/sales");
            else if (role === "manager") navigate("/dashboard/manager");
            else navigate("/");
        }
    }, [user, navigate])

    const handleLogin = async (e) => {
        e.preventDefault()
        
        if (!email || !password) {
            toast.error("Please fill all fields");
            return;
        }

        setLoading(true)

        try {
            const res = await axios.post(BASE_URL + "/api/auth/login", {
                email,
                password
            }, { withCredentials: true });

            if (res?.data?.data) {
                dispatch(addUser(res?.data?.data))
                toast.success("Successfully logged in!")
                
                Swal.fire({
                    title: "Welcome Back!",
                    text: `Hello ${res?.data?.data?.fullName?.split(" ")[0] || "User"}`,
                    icon: "success",
                    confirmButtonColor: "#042251",
                    timer: 2000
                })
            }
        } catch (err) {
            console.error(err?.response?.data?.message)
            toast.error(err?.response?.data?.message || "Invalid email or password")
            Swal.fire({
                title: "Login Failed!",
                text: err?.response?.data?.message || "Invalid email or password",
                icon: "error",
                confirmButtonColor: "#042251"
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-screen relative flex items-center justify-center bg-gradient-to-br from-[#eef5ff] via-white to-[#f7f7f7] font-poppins overflow-hidden'>
            {/* Floating Background Shapes */}
            <div className='absolute w-72 h-72 bg-[var(--accentColor)]/20 rounded-full blur-3xl top-[-80px] left-[-80px] animate-float'></div>
            <div className='absolute w-96 h-96 bg-[var(--secondary-Color)]/10 rounded-full blur-3xl bottom-[-100px] right-[-100px] animate-float'></div>

            {/* Main Card */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='w-[95%] md:w-[900px] grid md:grid-cols-2 bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-white/40'
            >
                {/* Left - Brand Experience */}
                <div className='hidden md:flex flex-col justify-center p-10 bg-gradient-to-br from-[var(--secondary-Color)] to-[#0b2d5a] text-white relative'>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className='space-y-5'
                    >
                        <FaUserShield className='text-5xl text-white/90' />
                        <h1 className='text-4xl font-bold'>Kulan Sport Store</h1>
                        <p className='text-white/80'>Smart management system for sports products, orders, inventory, and customer experience.</p>
                        <div className='space-y-2 text-sm bg-white/10 p-4 rounded-xl backdrop-blur-md'>
                            <p>✔ Real-time Product Control</p>
                            <p>✔ Order & Payment Tracking</p>
                            <p>✔ Customer Management</p>
                            <p>✔ Smart Inventory System</p>
                        </div>
                    </motion.div>
                </div>

                {/* Right - Login Form */}
                <div className='p-10 flex flex-col justify-center gap-6'>
                    <div className='text-center'>
                        <h2 className='text-3xl font-bold text-[var(--secondary-Color)]'>Welcome Back</h2>
                        <p className='text-gray-500 text-sm'>Login to access your sports dashboard</p>
                    </div>

                    <form onSubmit={handleLogin} className='space-y-5'>
                        <div className='relative group'>
                            <MdEmail className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)] group-focus-within:scale-110 transition' />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none transition-all shadow-sm'
                                required
                            />
                        </div>

                        <div className='relative group'>
                            <RiLockPasswordFill className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)] group-focus-within:scale-110 transition' />
                            <input
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className='w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none transition-all shadow-sm'
                                required
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            type="submit"
                            disabled={loading}
                            className='w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[var(--secondary-Color)] to-[#0b2d5a] hover:from-[var(--primary-Color)] hover:to-[var(--accentColor)] text-white py-3 rounded-xl font-semibold shadow-lg transition-all disabled:opacity-50'
                        >
                            <FaSignInAlt />
                            {loading ? "Logging in..." : "Login"}
                        </motion.button>
                    </form>

                    <p className='text-center text-sm text-gray-500'>
                        New user?
                        <NavLink to="/signup" className='text-[var(--accentColor)] font-semibold ml-1 hover:underline'>
                            Create account
                        </NavLink>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}

export default Login