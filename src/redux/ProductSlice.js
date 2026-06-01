// redux/ProductSlice.js
import { createSlice } from "@reduxjs/toolkit";

const ProductSlice = createSlice({
    name: "products",
    initialState: {
        products: [],
        loading: false,
        error: null
    },
    reducers: {
        addProduct: (state, action) => {
            state.products = action.payload;
            state.loading = false;
            state.error = null;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        }
    }
})

export default ProductSlice.reducer;
export const { addProduct, setLoading, setError } = ProductSlice.actions;