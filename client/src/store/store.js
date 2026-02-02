import { configureStore } from '@reduxjs/toolkit'
import todoReducer from '../features/todoSlice'
import userReducer from '../features/userSlice'
import cartReducer from '../features/cartSlice'
import { productApi } from '../services/products'
export const store = configureStore({
  reducer: {
    todos: todoReducer,
    user: userReducer,
    cart: cartReducer,

    [productApi.reducerPath]: productApi.reducer,


  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
})