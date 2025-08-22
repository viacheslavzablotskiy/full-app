import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./apiSlice";
import AuthReduser from '../features/auth/AuthSlice'



export const store = configureStore({
    reducer: {
        auth: AuthReduser,
        [apiSlice.reducerPath] : apiSlice.reducer
    },
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(apiSlice.middleware)
})


export type Appstore = typeof store;

export type AppDispatch = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>