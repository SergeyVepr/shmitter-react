

export const CHANGE_AVATAR = "CHANGE_AVATAR";
export const CHANGE_NAME = "CHANGE_NAME";
export const INCREASE_FOLLOWER = "INCREASE_FOLLOWER";
export const DECREASE_FOLLOWER = "DECREASE_FOLLOWER";
export const INCREASE_FOLLOWING = "INCREASE_FOLLOWING";
export const DECREASE_FOLLOWING = "DECREASE_FOLLOWING";

export const changeAvatar = url => ({
    type: CHANGE_AVATAR,
    payload: url
})

export const changeName = name => ({
    type:CHANGE_NAME,
    payload: name
})

export const increaseFollowers = (followers) => ({
    type: INCREASE_FOLLOWER,
    payload: followers
})

export const decreaseFollowers = (followers) => ({
    type: DECREASE_FOLLOWER,
    payload: followers
})

export const increaseFollowing = (following) => ({
    type: INCREASE_FOLLOWING,
    payload: following
})

export const decreaseFollowing = (following) => ({
    type: DECREASE_FOLLOWING,
    payload: following
})

