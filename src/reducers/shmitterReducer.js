import {
    CHANGE_AVATAR,
    CHANGE_NAME,
    DECREASE_FOLLOWER, DECREASE_FOLLOWING,
    INCREASE_FOLLOWER,
    INCREASE_FOLLOWING
} from "../actions/userAction.js";
import {CREATE_POST, DECREASE_LIKE_POST, INCREATE_LIKE_POST} from "../actions/postAction.js";

// typeof State = {
//     user:{
//         name:string,
//         avatar: string
//     },
//     stats: {
//         followers:number,
//         following: number
//     }
// }


export const shmitterReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...state, user: {...state.user, avatar: action.payload || state.user.avatar}};
        case CHANGE_NAME:
            return {...state, user: {...state.user, name: action.payload || state.user.name}};
        case INCREASE_FOLLOWER:
            return {...state, stats: {...state.stats, followers: action.payload + 1 || state.stats.followers}};
        case DECREASE_FOLLOWER:
            return {...state, stats: {...state.stats, followers: action.payload - 1 || state.stats.followers}};
        case INCREASE_FOLLOWING:
            return {...state, stats: {...state.stats, following: action.payload + 1 || state.stats.following}};
        case DECREASE_FOLLOWING:
            return {...state, stats: {...state.stats, following: action.payload - 1 || state.stats.following}};
        case CREATE_POST:
            return {...state, posts: [...state.posts, action.payload]};
        case INCREATE_LIKE_POST:
            return {...state, posts: state.posts.map((post, index) =>
                    index === action.payload ? {...post, likes: post.likes + 1} : post)};
        case DECREASE_LIKE_POST:
            return {...state, posts: state.posts.map((post, index) =>
                    index === action.payload ? {...post, likes: post.likes - 1} : post)};
        default:
            return state;
    }
}