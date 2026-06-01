// redux/AppStore.js
import { configureStore } from '@reduxjs/toolkit'
import ProductReducer from './ProductSlice'
import UserReducer from './UserSlice'
import CreateOrderReducer from './CreateOrderSlice'
import ProductDeatilsReducer from './ProductDetails'
import paymentReducer from './PaymentPaidSlice'

const AppStore = configureStore({
    reducer: {
        products: ProductReducer,
        user: UserReducer,
        create_Order: CreateOrderReducer,
        productDeatilsSlice: ProductDeatilsReducer,
        paymentpaid: paymentReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
})

export default AppStore