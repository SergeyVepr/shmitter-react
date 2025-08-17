import {configureStore} from "@reduxjs/toolkit";
import posts from "./features/postSlice.js";
import stats from "./features/statsSlice.js";
import user from "./features/userSlice.js";


export const store = configureStore({
    reducer: {
        posts,
        stats,
        user
    }
})