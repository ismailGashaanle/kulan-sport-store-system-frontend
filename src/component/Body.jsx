// component/Body.jsx
import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../pages/Footer'
import Adv from './Adv'
import axios from 'axios'
import { BASE_URL } from '../utils/constatnt'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../redux/UserSlice'

const Body = () => {
    const user = useSelector((store) => store?.user)
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(true)

    const fetchProfile = async () => {
        try {
            const res = await axios.get(
                BASE_URL + "/api/profile/view",
                { withCredentials: true }
            )

            if (res?.data?.data) {
                dispatch(addUser(res.data.data))
            }
        } catch (err) {
            console.log(err?.response?.data?.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (!user) {
            fetchProfile()
        } else {
            setLoading(false)
        }
    }, [])

    if (loading) {
        return (
            <div className='h-screen flex items-center justify-center'>
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--secondary-Color)]"></div>
            </div>
        )
    }

    return (
        <div className='min-h-screen flex flex-col'>
            {!user && <Adv />}
            <Navbar />
            <main className='flex-1'>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Body