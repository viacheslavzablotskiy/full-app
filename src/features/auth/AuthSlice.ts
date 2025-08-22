import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"

interface AuthCurrentUser {
    userId: string | null
}

const initialState: AuthCurrentUser = {
    userId: null
}



const AuthSlise = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginUser(state, action: PayloadAction<AuthCurrentUser>) {
            state.userId = action.payload.userId
        },
        logoutUser(state) {
            state.userId = null
        }
    }
})

export const { loginUser, logoutUser} = AuthSlise.actions

export default AuthSlise.reducer

export const getCurrentUserSelector = (state: RootState) => state.auth.userId