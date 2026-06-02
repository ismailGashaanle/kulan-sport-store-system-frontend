// // Hooks/useClearCancelAllOrder.js
// import { useCallback } from 'react'
// import axios from 'axios'
// import { BASE_URL } from '../utils/constatnt'
// import { useDispatch } from 'react-redux'
// import { clearCart, setOrders } from '../redux/CreateOrderSlice';
// import Swal from 'sweetalert2';
// import toast from 'react-hot-toast';

// function useClearCancelAllOrder() {
//     const dispatch = useDispatch();

//     const ClearCart = useCallback(async () => {
//         try {
//             const res = await axios.delete(
//                 BASE_URL + "/api/v1/orders/cancel/all/order",
//                 { withCredentials: true }
//             );
            
//             dispatch(clearCart());
//             toast.success(res.data?.message || "Cart cleared successfully");
//             Swal.fire({
//                 title: "Cart Cleared",
//                 text: res.data?.message || "All items have been removed from your cart",
//                 icon: "success",
//                 confirmButtonColor: "#042251"
//             });
//             return true;
//         } catch (err) {
//             console.error(err);
//             toast.error(err?.response?.data?.message || "Failed to clear cart");
//             return false;
//         }
//     }, [dispatch]);

//     return ClearCart;
// }

// export default useClearCancelAllOrder;


// Hooks/useClearCancelAllOrder.js
import { useCallback } from 'react'
import axios from 'axios'
import { BASE_URL } from '../utils/constatnt'
import { useDispatch } from 'react-redux'
import { clearCart } from '../redux/CreateOrderSlice';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';

function useClearCancelAllOrder() {
    const dispatch = useDispatch();

    const ClearCart = useCallback(async () => {
        try {
            const res = await axios.delete(
                BASE_URL + "/api/v1/orders/cancel/all/order",
                { withCredentials: true }
            );
            
            dispatch(clearCart());
            toast.success(res.data?.message || "Cart cleared successfully");
            Swal.fire({
                title: "Cart Cleared",
                text: "All items have been removed from your cart",
                icon: "success",
                confirmButtonColor: "#042251",
                timer: 2000
            });
            return true;
        } catch (err) {
            console.error("Clear cart error:", err);
            toast.error(err?.response?.data?.message || "Failed to clear cart");
            return false;
        }
    }, [dispatch]);

    return ClearCart;
}

export default useClearCancelAllOrder;