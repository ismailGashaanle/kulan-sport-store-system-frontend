// Hooks/useFetchOrder.js
import { useCallback } from 'react'
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setOrders } from "../redux/CreateOrderSlice";
import { BASE_URL } from "../utils/constatnt";
import toast from 'react-hot-toast';

function useFetchOrders() {
    const user = useSelector((store) => store?.user);
    const dispatch = useDispatch();

    const getOrders = useCallback(async () => {
        if (!user) return [];

        try {
            const res = await axios.get(
                `${BASE_URL}/api/v1/my/order`,
                { withCredentials: true }
            );

            const orders = res?.data?.data || [];
            dispatch(setOrders(orders));
            return orders;
        } catch (err) {
            console.error("Fetch Orders Error:", err?.response?.data?.message || err.message);
            if (err?.response?.status !== 404) {
                toast.error("Failed to fetch orders");
            }
            return [];
        }
    }, [user, dispatch]);

    return getOrders;
}

export default useFetchOrders;