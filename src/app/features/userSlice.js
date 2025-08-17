import {createSlice} from "@reduxjs/toolkit";


const defaultState = {
    name: "monster",
    avatar: 'https://gravatar.com/avatar/000?d=monsterid'
}

const userSlice = createSlice({
    name: "user",
    initialState: defaultState,
    reducers: {
        CHANGE_AVATAR: (state, action) => {
            state.avatar = action.payload || state.avatar;
        },
        CHANGE_NAME: (state, action) => {
            state.name = action.payload || state.name;
        },
    }
})

export const {CHANGE_NAME, CHANGE_AVATAR} = userSlice.actions;
export default userSlice.reducer;