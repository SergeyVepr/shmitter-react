import {createSlice} from "@reduxjs/toolkit";

const defaultPost = []

const postSlice = createSlice({
    name: "posts",
    initialState: defaultPost,
    reducers: {
        CREATE_POST: (state, action) => {
            state.push(action.payload)
        },
        INCREATE_LIKE_POST: (state, action) => {
            state[action.payload].likes += 1
        },
        DECREASE_LIKE_POST: (state, action) => {
            state[action.payload].likes -= 1
        },
        CHANGE_NAME_POST: (state, action) => {
            const {index, newName} = action.payload
            state[index].name = newName;
        },
        CHANGE_CONTEXT_POST: (state, action) => {
            const {index, newContext } = action.payload
            state[index].context = newContext;
        }
    }
})

export const {CHANGE_CONTEXT_POST,CREATE_POST, INCREATE_LIKE_POST, DECREASE_LIKE_POST, CHANGE_NAME_POST} = postSlice.actions;
export default postSlice.reducer;