import {DECREASE_FOLLOWER, DECREASE_FOLLOWING, INCREASE_FOLLOWER, INCREASE_FOLLOWING} from "../actions/userAction.js";

     const defaultState = {
        followers:0,
        following: 0
    }

export const statsReducer = (state = defaultState, action) => {
    switch (action.type) {
        case INCREASE_FOLLOWER:
            return {...state, followers: action.payload + 1 || state.followers};
        case DECREASE_FOLLOWER:
            return {...state, followers: action.payload - 1 || state.followers};
        case INCREASE_FOLLOWING:
            return {...state, following: action.payload + 1 || state.following};
        case DECREASE_FOLLOWING:
            return {...state, following: action.payload - 1 || state.following};
        default:
            return state;
    }
}