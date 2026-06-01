// Hooks/useprofile.js
import { useCallback } from 'react'
import { BASE_URL } from '../utils/constatnt'
import axios from 'axios'
import { addUser } from '../redux/UserSlice'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'

function useprofile() {
    const user = useSelector((store) => store?.user)
    const dispatch = useDispatch()

    const fetchProfile = useCallback(async () => {
        if (user) return user;

        try {
            const res = await axios.get(
                BASE_URL + "/api/profile/view",
                { withCredentials: true }
            )

            if (res?.data?.data) {
                dispatch(addUser(res.data.data))
                return res.data.data
            }
        } catch (err) {
            console.error(err?.response?.data?.message)
            toast.error(err?.response?.data?.message || "Failed to fetch profile")
        }
    }, [dispatch, user])

    return fetchProfile
}

export default useprofile