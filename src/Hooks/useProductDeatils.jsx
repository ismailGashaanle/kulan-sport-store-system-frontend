// Hooks/useProductDeatils.js
import { useCallback } from 'react'
import { BASE_URL } from '../utils/constatnt';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addProductDeatilsSlice } from '../redux/ProductDetails';
import toast from 'react-hot-toast';

function useProductDeatils() {
    const dispatch = useDispatch();

    const productDetail = useCallback(async (id) => {
        if (!id) {
            toast.error("No product ID provided");
            return null;
        }

        try {
            const res = await axios.get(
                BASE_URL + `/api/v1/product/details/${id}`,
                { withCredentials: true }
            );
            
            if (res?.data?.data) {
                dispatch(addProductDeatilsSlice(res?.data?.data));
                return res?.data?.data;
            }
            return null;
        } catch (err) {
            console.error("Error fetching product details:", err);
            toast.error(err?.response?.data?.message || "Failed to fetch product details");
            return null;
        }
    }, [dispatch]);

    return productDetail;
}

export default useProductDeatils;