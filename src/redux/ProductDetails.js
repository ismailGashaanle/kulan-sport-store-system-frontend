// redux/ProductDetails.js
import { createSlice } from "@reduxjs/toolkit";

const ProductDetailsSlice = createSlice({
    name: "productDeatilsSlice",
    initialState: null,
    reducers: {
        addProductDeatilsSlice: (state, action) => {
            return action.payload
        },
        clearProductDetails: () => {
            return null
        }
    }
})

export default ProductDetailsSlice.reducer
export const { addProductDeatilsSlice, clearProductDetails } = ProductDetailsSlice.actions