// redux/PaymentPaidSlice.js
import { createSlice } from '@reduxjs/toolkit'

const PaymentPaidSlice = createSlice({
    name: "paymentpaid",
    initialState: [],
    reducers: {
        addPayment: (state, action) => {
            return action.payload
        },
        clearPayments: () => {
            return []
        }
    }
})

export default PaymentPaidSlice.reducer
export const { addPayment, clearPayments } = PaymentPaidSlice.actions