import { combineReducers } from "@reduxjs/toolkit";
import AuthReduser from '../features/auth/AuthSlice'
import { apiSlice } from "./apiSlice";


export const rootReduer = combineReducers({
    auth: AuthReduser,
    [apiSlice.reducerPath]: apiSlice.reducer 
})