
export const CREATE_POST = 'CREATE_POST';
export const INCREATE_LIKE_POST = 'INCREATE_LIKE_POST';
export const DECREASE_LIKE_POST = 'DECREASE_LIKE_POST';

export const createPost = (posts) => ({
    type: CREATE_POST,
    payload: posts
});

export const increatePostLike = (index) => ({
    type: INCREATE_LIKE_POST,
    payload: index
});

export const decreasePostLike = (index) => ({
    type: DECREASE_LIKE_POST,
    payload: index
})


