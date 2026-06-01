// component/Profile.jsx
import React, { useEffect, useState } from 'react'
import { GoPersonFill } from 'react-icons/go'
import { useDispatch, useSelector } from 'react-redux'
import { BASE_URL } from '../utils/constatnt'
import { FiPhoneCall } from 'react-icons/fi'
import { CgCalendarDates } from 'react-icons/cg'
import axios from 'axios'
import { addUser } from '../redux/UserSlice'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

function Profile() {
    const user = useSelector((store) => store?.user)
    const [photoImage, setPhotoImage] = useState(null)
    const [gender, setGender] = useState(user?.gender || "male")
    const [fullName, setFullName] = useState(user?.fullName || "")
    const [phone, setPhone] = useState(user?.phone || "")
    const [dateOfBirth, setDateOfBirth] = useState(user?.dateOfBirth || "")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        if (!user) {
            navigate("/", { replace: true })
        }
    }, [user, navigate])

    useEffect(() => {
        if (user) {
            setGender(user?.gender || "male")
            setFullName(user?.fullName || "")
            setPhone(user?.phone || "")
            setDateOfBirth(user?.dateOfBirth || "")
        }
    }, [user])

    const handleEditProfile = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const res = await axios.patch(BASE_URL + "/api/profile/edit", {
                fullName,
                phone,
                gender,
                dateOfBirth,
                photoImage: photoImage || user?.photoImage
            }, {
                withCredentials: true
            })

            dispatch(addUser(res?.data?.data));
            toast.success("Profile updated successfully!")
        } catch (err) {
            console.error(err)
            toast.error(err?.response?.data?.message || "Failed to update profile")
        } finally {
            setLoading(false)
        }
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    }

    if (!user) return null

    return (
        <div className='min-h-screen bg-gray-50 py-8'>
            <div className='container mx-auto px-4'>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto'>
                    {/* Profile Card */}
                    <div className='lg:col-span-1'>
                        <div className='bg-white rounded-xl shadow-md p-6 text-center'>
                            <div className='relative inline-block'>
                                <img 
                                    className='w-32 h-32 rounded-full object-cover ring-4 ring-[var(--secondary-Color)] mx-auto' 
                                    src={photoImage || user?.photoImage || "https://via.placeholder.com/150"} 
                                    alt={user?.fullName}
                                />
                                <label className="absolute bottom-0 right-0 bg-[var(--secondary-Color)] text-white p-2 rounded-full cursor-pointer hover:bg-[var(--primary-Color)] transition">
                                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                                    📷
                                </label>
                            </div>
                            <h2 className='text-xl font-bold mt-4'>{user?.fullName}</h2>
                            <p className='text-gray-500 capitalize'>{user?.role}</p>
                            <div className='mt-4 pt-4 border-t'>
                                <p className='text-sm text-gray-500'>{user?.email}</p>
                                <p className='text-sm text-gray-500'>{user?.phone}</p>
                            </div>
                        </div>
                    </div>

                    {/* Edit Form */}
                    <div className='lg:col-span-2'>
                        <div className='bg-white rounded-xl shadow-md p-6'>
                            <h3 className='text-xl font-bold mb-6'>Edit Profile</h3>
                            <form onSubmit={handleEditProfile} className='space-y-4'>
                                <div className='relative group'>
                                    <GoPersonFill className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)]' />
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className='w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none'
                                        required
                                    />
                                </div>

                                <div className='relative group'>
                                    <FiPhoneCall className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)]' />
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className='w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none'
                                        required
                                    />
                                </div>

                                <div className='relative group'>
                                    <CgCalendarDates className='absolute top-3.5 left-3 text-xl text-[var(--secondary-Color)]' />
                                    <input
                                        type="date"
                                        value={dateOfBirth?.split('T')[0] || ''}
                                        onChange={(e) => setDateOfBirth(e.target.value)}
                                        className='w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--accentColor)] outline-none'
                                    />
                                </div>

                                <div className='flex gap-6'>
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="male"
                                            checked={gender === "male"}
                                            onChange={(e) => setGender(e.target.value)}
                                            className="accent-[var(--secondary-Color)]"
                                        />
                                        Male
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="female"
                                            checked={gender === "female"}
                                            onChange={(e) => setGender(e.target.value)}
                                            className="accent-[var(--secondary-Color)]"
                                        />
                                        Female
                                    </label>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className='w-full bg-gradient-to-r from-[var(--secondary-Color)] to-[#0b2d5a] text-white py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50'
                                >
                                    {loading ? "Saving..." : "Save Changes"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile