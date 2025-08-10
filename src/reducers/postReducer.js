import {CREATE_POST, DECREASE_LIKE_POST, INCREATE_LIKE_POST} from "../actions/postAction.js";

const defaultPost = {
    posts: []
}

export const postReducer = (state = defaultPost, action) => {
    switch (action.type) {
        case CREATE_POST:
            return [...state, action.payload];
        case INCREATE_LIKE_POST:
            return state.map((post, index) =>
                index === action.payload ? { ...post, likes: post.likes + 1 } : post
            );
        case DECREASE_LIKE_POST:
            return state.map((post, index) =>
                index === action.payload ? { ...post, likes: post.likes - 1 } : post
            );
        default:
            return state;
    }
};