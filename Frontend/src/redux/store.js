import {configureStore}  from '@reduxjs/toolkit'  
import userReducer from './userSlice'
import cartReducer from './cartSlice'
import productReducer from './productSlice'
import wishlistReducer from './wishlistSlice'

const store = configureStore({
    reducer: {
 
        user: userReducer,
        cart: cartReducer,
        products: productReducer,
        wishlist: wishlistReducer
    }
}) 
export default store;
