// // Hooks/CreateOrder.js
// import { useCallback } from 'react'
// import axios from 'axios';
// import { BASE_URL } from '../utils/constatnt';
// import { useDispatch, useSelector } from 'react-redux';
// import { addOrder } from '../redux/CreateOrderSlice';
// import toast from 'react-hot-toast';

// function UseCreateOrder() {
//     const user = useSelector((store) => store?.user);
//     const dispatch = useDispatch();

//     const createNewOrder = useCallback(async (id) => {
//         if (!user) {
//             toast.error("Please login to add items to cart");
//             return null;
//         }

//         try {
//             const res = await axios.post(
//                 BASE_URL + `/api/v1/order/create/${id}`,
//                 {
//                     quantity: 1,
//                     address: {
//                         street: "Default Street",
//                         city: "Default City",
//                         country: "Default Country"
//                     },
//                     delivery: {
//                         fullName: user?.fullName || "User",
//                         phone: user?.phone || "0000000000",
//                         deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
//                     }
//                 },
//                 { withCredentials: true }
//             );

//             if (res?.data?.data) {
//                 dispatch(addOrder(res?.data?.data));
//                 toast.success("Item added to cart!");
//                 return res?.data?.data;
//             }
//         } catch (err) {
//             console.error(err?.response?.data?.message);
//             toast.error(err?.response?.data?.message || "Failed to add to cart");
//             return null;
//         }
//     }, [user, dispatch]);

//     return createNewOrder;
// }

// export default UseCreateOrder;


// Hooks/CreateOrder.js
import { useCallback } from 'react'
import axios from 'axios';
import { BASE_URL } from '../utils/constatnt';
import { useDispatch, useSelector } from 'react-redux';
import { addOrder } from '../redux/CreateOrderSlice';
import toast from 'react-hot-toast';

function UseCreateOrder() {
    const user = useSelector((store) => store?.user);
    const dispatch = useDispatch();

    const createNewOrder = useCallback(async (id, deliveryInfo = null) => {
        if (!user) {
            toast.error("Please login to add items to cart");
            return null;
        }

        try {
            // Use provided delivery info or defaults
            const address = {
                street: deliveryInfo?.street || "Default Street",
                city: deliveryInfo?.city || "Default City",
                country: deliveryInfo?.country || "Default Country"
            };

            const delivery = {
                fullName: deliveryInfo?.fullName || user?.fullName || "User",
                phone: deliveryInfo?.phone || user?.phone || "0000000000",
                deliveryDate: deliveryInfo?.deliveryDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
            };

            const res = await axios.post(
                BASE_URL + `/api/v1/order/create/${id}`,
                {
                    quantity: 1,
                    address: address,
                    delivery: delivery
                },
                { withCredentials: true }
            );

            if (res?.data?.data) {
                dispatch(addOrder(res?.data?.data));
                toast.success("Item added to cart!");
                return res?.data?.data;
            }
            return null;
        } catch (err) {
            console.error("Create order error:", err?.response?.data?.message);
            toast.error(err?.response?.data?.message || "Failed to add to cart");
            return null;
        }
    }, [user, dispatch]);

    return createNewOrder;
}

export default UseCreateOrder;