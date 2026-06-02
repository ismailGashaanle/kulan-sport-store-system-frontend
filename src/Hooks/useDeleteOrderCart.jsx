// // Hooks/useDeleteOrderCart.js
// import { useCallback } from 'react'
// import axios from 'axios'
// import { BASE_URL } from '../utils/constatnt'
// import Swal from 'sweetalert2'
// import toast from 'react-hot-toast'

// function useDeleteOrderCart() {
//     const deleteCartOrder = useCallback(async (id) => {
//         try {
//             const res = await axios.delete(
//                 BASE_URL + `/api/v1/orders/cancel/${id}`,
//                 { withCredentials: true }
//             );

//             if (res.data?.message === "successfully cancel order") {
//                 toast.success(res.data.message);
//                 Swal.fire({
//                     title: "Order Cancelled",
//                     text: res.data?.message,
//                     icon: "success",
//                     confirmButtonColor: "#042251"
//                 });
//                 return true;
//             } else {
//                 toast.error(res.data?.message || "Failed to cancel order");
//                 return false;
//             }
//         } catch (err) {
//             console.error(err?.response?.data?.message);
//             toast.error(err?.response?.data?.message || "Failed to cancel order");
//             Swal.fire({
//                 title: "Cancellation Failed",
//                 text: err?.response?.data?.message || "Unable to cancel order",
//                 icon: "error",
//                 confirmButtonColor: "#042251"
//             });
//             return false;
//         }
//     }, []);

//     return deleteCartOrder;
// }

// export default useDeleteOrderCart;


// Hooks/useDeleteOrderCart.js
import { useCallback } from 'react'
import axios from 'axios'
import { BASE_URL } from '../utils/constatnt'
import Swal from 'sweetalert2'
import toast from 'react-hot-toast'

function useDeleteOrderCart() {
    const deleteCartOrder = useCallback(async (id) => {
        if (!id) {
            toast.error("Invalid order ID");
            return false;
        }
        
        try {
            const res = await axios.delete(
                BASE_URL + `/api/v1/orders/cancel/${id}`,
                { withCredentials: true }
            );

            if (res.data?.message === "successfully cancel order") {
                toast.success("Order cancelled successfully");
                Swal.fire({
                    title: "Order Cancelled",
                    text: "Item has been removed from your cart",
                    icon: "success",
                    confirmButtonColor: "#042251",
                    timer: 2000
                });
                return true;
            } else {
                toast.error(res.data?.message || "Failed to cancel order");
                return false;
            }
        } catch (err) {
            console.error("Delete order error:", err?.response?.data?.message);
            toast.error(err?.response?.data?.message || "Failed to cancel order");
            return false;
        }
    }, []);

    return deleteCartOrder;
}

export default useDeleteOrderCart;