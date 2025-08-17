import {createSlice} from "@reduxjs/toolkit";


const defaultState = {
    followers: 0,
    following: 0
}

const statsSlice = createSlice({
    name: "stats",
    initialState: defaultState,
    reducers: {
        INCREASE: (state, action) => {state[action.payload] += 1 },
        DECREASE: (state, action) => {state[action.payload] > 0 ? state[action.payload] -= 1 : 0}
    }
})

export const {INCREASE, DECREASE} = statsSlice.actions;
export default statsSlice.reducer;