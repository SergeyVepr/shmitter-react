import {
    CHANGE_AVATAR,
    CHANGE_NAME,
    DECREASE_FOLLOWER, DECREASE_FOLLOWING,
    INCREASE_FOLLOWER,
    INCREASE_FOLLOWING
} from "../actions/userAction.js";
import {CREATE_POST, DECREASE_LIKE_POST, INCREATE_LIKE_POST} from "../actions/postAction.js";
import {userReducer} from "./userReducer.js";
import {postReducer} from "./postReducer.js";
import {statsReducer} from "./statsReducer.js";
import {combineReducers} from "redux";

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


export const rootReducer = combineReducers(  {
      user: userReducer,
      posts: postReducer,
      stats: statsReducer
})