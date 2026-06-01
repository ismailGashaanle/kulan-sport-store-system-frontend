// redux/CreateOrderSlice.js
import { createSlice } from "@reduxjs/toolkit";

const CreateOrderSlice = createSlice({
    name: "create_Order",
    initialState: [],
    reducers: {
        addOrder: (state, action) => {
            const exists = state.find(order => order._id === action.payload._id);
            if (!exists) {
                state.push(action.payload);
            }
        },
        setOrders: (state, action) => {
            return Array.isArray(action.payload) ? action.payload : [];
        },
        removeOrder: (state, action) => {
            return state.filter(order => order._id !== action.payload);
        },
        clearCart: () => {
            return [];
        },
        updateOrderStatus: (state, action) => {
            const { orderId, status } = action.payload;
            const order = state.find(order => order._id === orderId);
            if (order) {
                order.status = status;
            }
        }
    }
});

export const { addOrder, setOrders, removeOrder, clearCart, updateOrderStatus } = CreateOrderSlice.actions;
export default CreateOrderSlice.reducer;