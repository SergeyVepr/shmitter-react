import {createSlice} from "@reduxjs/toolkit";


const defaultState = {
    followers: 0,
    following: 0
}

const statsSlice = createSlice({
    name: "stats",
    initialState: defaultState,
    reducers: {
        // INCREASE: (state, action) => {state[action.payload] += 1 },
        // DECREASE: (state, action) => {state[action.payload] > 0 ? state[action.payload] -= 1 : 0}
        CHANGE_STATS: {
            reducer: (state, action) => {
                const {type, sum} = action.payload;
                const res = state[type] + sum;
                state[type] = res >= 0 ? res : 0;
            },
            prepare: (type, sum) => ({payload: {type, sum}})
        }
    }
})

// export const {INCREASE, DECREASE} = statsSlice.actions;
export const {CHANGE_STATS} = statsSlice.actions;
export default statsSlice.reducer;