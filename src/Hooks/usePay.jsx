// Hooks/usePay.js
import { useCallback } from 'react'
import axios from "axios";
import { BASE_URL } from "../utils/constatnt";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { setOrders } from "../redux/CreateOrderSlice";

function usePay() {
    const dispatch = useDispatch();

    const payPayment = useCallback(async (id, paymentMethod) => {
        if (!paymentMethod) {
            toast.error("Please select payment method");
            Swal.fire({
                title: "Payment Method Required",
                text: "Please choose a payment method to continue",
                icon: "warning",
                confirmButtonColor: "#042251",
            });
            return false;
        }

        try {
            const res = await axios.post(
                `${BASE_URL}/api/v1/payments/${id}`,
                { paymentMethod },
                { withCredentials: true }
            );

            toast.success(res.data?.message || "Payment successful!");
            
            Swal.fire({
                title: "Payment Successful!",
                text: res.data?.message || "Your payment has been processed successfully",
                icon: "success",
                confirmButtonColor: "#042251",
            });

            if (res?.data?.data) {
                dispatch(setOrders(res.data.data));
            }
            
            return true;
        } catch (err) {
            const msg = err?.response?.data?.message || "Payment failed";
            toast.error(msg);
            Swal.fire({
                title: "Payment Failed",
                text: msg,
                icon: "error",
                confirmButtonColor: "#042251",
            });
            return false;
        }
    }, [dispatch]);

    return payPayment;
}

export default usePay;