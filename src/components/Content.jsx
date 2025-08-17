import {useDispatch, useSelector} from "react-redux";
import {useState} from "react";
import {
    CREATE_POST,
    INCREATE_LIKE_POST,
    DECREASE_LIKE_POST,
    CHANGE_NAME_POST,
    CHANGE_CONTEXT_POST
} from "../app/features/postSlice.js";

const Content = () => {
    const posts = useSelector(state => state.posts);
    const dispatch = useDispatch();
    const [numPost, setNumPost] = useState(1)


    const handleAddPost = () => {
        const newPost = {
            name: "Post Name_" + numPost,
            avatar: 'https://gravatar.com/avatar/000?d=monsterid',
            context: "Context",
            likes: 0
        };
        dispatch(CREATE_POST(newPost));
        setNumPost(numPost + 1);
    }

    const changeNamePost = (index) => {
        const text = prompt('Enter name post');
        if(text){
            dispatch(CHANGE_NAME_POST({index, newName: text}));
        }

    }

    const changeContextPost = (index) => {
        const text = prompt('Enter context POST');
        if(text){
            dispatch(CHANGE_CONTEXT_POST({index, newContext: text}));
        }
    }
    return (
        <div className={'content'}>
            <button  onClick={() => handleAddPost()}>New Post</button>
            {posts.map((post,index) => (
                <div className={'boxPost'}  key={index}>
                    <h4
                        onClick={() => changeNamePost(index)}
                        className={'postName'}>{post.name}</h4>
                    <img className={'postImg'} src={post.avatar}/>
                    <h6
                        onClick={() => changeContextPost(index)}
                        className={'postContext'}>{post.context} </h6>
                    <p className={'postLike'}>
                        <span onClick={() => dispatch(INCREATE_LIKE_POST(index))}>👍</span>
                        <span style={{ margin: '0 5px' }}>{post.likes}</span>
                        <span onClick={() => dispatch(DECREASE_LIKE_POST(index))}>👎</span>
                    </p>
                </div>
            ))}

        </div>
    );
};

export default Content;