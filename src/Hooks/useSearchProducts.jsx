// Hooks/useSearchProducts.js
import { useCallback } from 'react'
import axios from 'axios';
import { BASE_URL } from '../utils/constatnt';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addProduct, setLoading, setError } from '../redux/ProductSlice';
import toast from 'react-hot-toast';

function useSearchProducts() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const searchProduct = useCallback(async (search) => {
        if (!search || search.trim() === "") {
            toast.error("Please enter a search term");
            return;
        }

        dispatch(setLoading(true));
        
        try {
            const res = await axios({
                method: 'get',
                url: BASE_URL + `/api/v1/products/search/?q=${encodeURIComponent(search)}`,
                withCredentials: true
            });
            
            if (res?.data?.data) {
                dispatch(addProduct(res?.data?.data));
                navigate("/products");
                toast.success(`Found ${res?.data?.data?.length || 0} products`);
            }
        } catch (err) {
            console.error("Search error:", err);
            dispatch(setError(err?.response?.data?.message || "Search failed"));
            toast.error(err?.response?.data?.message || "No products found");
        } finally {
            dispatch(setLoading(false));
        }
    }, [dispatch, navigate]);

    return searchProduct;
}

export default useSearchProducts;