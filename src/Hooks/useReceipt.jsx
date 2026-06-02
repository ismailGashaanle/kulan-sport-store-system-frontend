// // Hooks/useReceipt.js
// import { useCallback } from 'react'
// import axios from 'axios'
// import { useDispatch } from 'react-redux'
// import { addPayment } from '../redux/PaymentPaidSlice';
// import { BASE_URL } from '../utils/constatnt';
// import toast from 'react-hot-toast';

// function useReceipt() {
//     const dispatch = useDispatch();

//     const getALLpaymentPaid = useCallback(async () => {
//         try {
//             const res = await axios.get(
//                 BASE_URL + "/api/v1/get/my/receipt",
//                 { withCredentials: true }
//             );
            
//             if (res?.data?.data) {
//                 dispatch(addPayment(res?.data?.data));
//                 return res?.data?.data;
//             }
//         } catch (err) {
//             console.error("Error fetching receipts:", err);
//             toast.error(err?.response?.data?.message || "Failed to fetch receipts");
//         }
//     }, [dispatch]);

//     return getALLpaymentPaid;
// }

// export default useReceipt;


// Hooks/useReceipt.js
import { useCallback } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addPayment } from '../redux/PaymentPaidSlice';
import { BASE_URL } from '../utils/constatnt';
import toast from 'react-hot-toast';

function useReceipt() {
    const dispatch = useDispatch();

    const getALLpaymentPaid = useCallback(async (dateFilter = null) => {
        try {
            let url = `${BASE_URL}/api/v1/get/my/receipt`;
            
            // If date filter is provided, use the date endpoint
            if (dateFilter) {
                url = `${BASE_URL}/api/v1/get/receipt/by/date/${dateFilter}`;
            }
            
            const res = await axios.get(url, { withCredentials: true });
            
            if (res?.data?.data) {
                dispatch(addPayment(res?.data?.data));
                return res?.data?.data;
            }
        } catch (err) {
            console.error("Error fetching receipts:", err);
            toast.error(err?.response?.data?.message || "Failed to fetch receipts");
            return [];
        }
    }, [dispatch]);

    return getALLpaymentPaid;
}

export default useReceipt;