// component/SignUp.jsx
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
import { BiPhoneCall } from 'react-icons/bi'
import { BsPerson } from 'react-icons/bs'

function SignUp() {
    const user = useSelector((store) => store?.user)
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        role: 'user',
        password: ''
    })

    useEffect(() => {
        if (user) {
            navigate("/login", { replace: true })
        }
    }, [user, navigate])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSignup = async (e) => {
        e.preventDefault()
        
        const { fullName, email, phone, role, password } = formData
        
        if (!fullName || !email || !phone || !password) {
            toast.error("Please fill all fields");
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        setLoading(true)

        try {
            const res = await axios.post(BASE_URL + "/api/auth/register", {
                fullName,
                email,
                phone,
                role,
                password
            }, { withCredentials: true });

            if (res?.data?.data) {
                toast.success("Successfully Signed up!")
                
                Swal.fire({
                    title: "Account Created!",
                    text: `Welcome ${res?.data?.data?.fullName?.split(" ")[0] || "User"}! Please login to continue`,
                    icon: "success",
                    confirmButtonColor: "#042251"
                })

                navigate("/login", { replace: true })
            }
        } catch (err) {
            console.error(err?.response?.data?.message)
            toast.error(err?.response?.data?.message || "Registration failed")
            Swal.fire({
                title: "Signup Failed!",
                text: err?.response?.data?.message || "Unable to create account",
                icon: "error",
                confirmButtonColor: "#042251"
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-screen relative flex items-center justify-center bg-gradient-to-br from-[#eef5ff] via-white to-[#f7f7f7] font-poppins overflow-hidden'>
            <div className='absolute w-72 h-72 bg-[var(--accentColor)]/20 rounded-full blur-3xl top-[-80px] left-[-80px] animate-float'></div>
            <div className='absolute w-96 h-96 bg-[var(--secondary-Color)]/10 rounded-full blur-3xl bottom-[-100px] right-[-100px] animate-float'></div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='w-[95%] md:w-[900px] grid md:grid-cols-2 bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-white/40'
            >
                <div className='hidden md:flex flex-col justify-center p-10 bg-gradient-to-br from-[var(--secondary-Color)] to-[#0b2d5a] text-white relative'>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className='space-y-5'
                    >
                        <FaUserShield className='text-5xl text-white/90' />
                        <h1 className='text-4xl font-bold'>Join Kulan Sport</h1>
                        <p className='text-white/80'>Create your account and start managing your sports store experience.</p>
                        <div className='space-y-2 text-sm bg-white/10 p-4 rounded-xl backdrop-blur-md'>
                            <p>✔ Easy Order Management</p>
                            <p>✔ Track Your Payments</p>
                            <p>✔ Access Special Offers</p>
                            <p>✔ 24/7 Customer Support</p>
                        </div>
                    </motion.div>
                </div>

                <div className='p-10 flex flex-col justify-center gap-6'>
                    <div className='text-center'>
                        <h2 className='text-3xl font-bold text-[var(--secondary-Color)]'>Create Account</h2>
                        <p className='text-gray-500 text-sm'>Sign up to get started</p>
                    </div>

                    <form onSubmit={handleSignup} className='space-y-4'>
                        <div className='relative group'>
                            <BsPerson className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)] group-focus-within:scale-110 transition' />
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChange={handleChange}
                                className='w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none transition-all shadow-sm'
                                required
                            />
                        </div>

                        <div className='relative group'>
                            <MdEmail className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)] group-focus-within:scale-110 transition' />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                className='w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none transition-all shadow-sm'
                                required
                            />
                        </div>

                        <div className='relative group'>
                            <BiPhoneCall className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)] group-focus-within:scale-110 transition' />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                className='w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none transition-all shadow-sm'
                                required
                            />
                        </div>

                        <div className='relative group'>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className='w-full px-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none transition-all shadow-sm appearance-none bg-white'
                            >
                                <option value="user">Customer</option>
                                <option value="storekeeper">Storekeeper</option>
                                <option value="sales_staff">Sales Staff</option>
                                <option value="admin">Admin</option>
                                <option value="InventoryManager"> InventoryManager</option>
                            </select>
                        </div>

                        <div className='relative group'>
                            <RiLockPasswordFill className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)] group-focus-within:scale-110 transition' />
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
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
                            {loading ? "Creating Account..." : "Sign Up"}
                        </motion.button>
                    </form>

                    <p className='text-center text-sm text-gray-500'>
                        Already have an account?
                        <NavLink to="/login" className='text-[var(--accentColor)] font-semibold ml-1 hover:underline'>
                            Login
                        </NavLink>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}

export default SignUp