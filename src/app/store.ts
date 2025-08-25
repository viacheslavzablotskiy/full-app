import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./apiSlice";
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER} from 'redux-persist'
import storage from 'redux-persist/lib/storage';
import { rootReduer } from "./reduser";


const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['auth'],
    blacklist: [apiSlice.reducerPath]

}

const persistedReduser = persistReducer(persistConfig, rootReduer)


export const store = configureStore({
    reducer: persistedReduser,
    middleware: getDefaultMiddleware => getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        }
    }).concat(apiSlice.middleware)
})

export const persister = persistStore(store)

export type Appstore = typeof store;

export type AppDispatch = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>