// Hooks/useLogout.js
import { useCallback } from 'react'
import axios from 'axios';
import { BASE_URL } from '../utils/constatnt';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RemoveUser } from '../redux/UserSlice';
import { clearCart } from '../redux/CreateOrderSlice';
import { clearProductDetails } from '../redux/ProductDetails';
import { clearPayments } from '../redux/PaymentPaidSlice';
import toast from 'react-hot-toast';

function useLogout() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const user = useSelector((store) => store?.user);

    const logoutHandle = useCallback(async () => {
        if (!user) {
            navigate("/");
            return;
        }
        
        try {
            await axios.post(BASE_URL + "/api/auth/logout", {}, { withCredentials: true });
            dispatch(RemoveUser());
            dispatch(clearCart());
            dispatch(clearProductDetails());
            dispatch(clearPayments());
            toast.success("Logged out successfully");
            navigate("/");
        } catch (err) {
            console.error(err?.response?.data?.message);
            toast.error(err?.response?.data?.message || "Logout failed");
        }
    }, [dispatch, navigate, user]);

    return logoutHandle;
}

export default useLogout;