import {useDispatch, useSelector} from "react-redux";
import {createPost, decreasePostLike, increatePostLike} from "../actions/postAction.js";
import {useState} from "react";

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
        dispatch(createPost(newPost));
        setNumPost(numPost + 1);
    }





    return (
        <div className={'content'}>
            <button  onClick={() => handleAddPost()}>New Post</button>
            {posts.map((post,index) => (
                <div className={'boxPost'}  key={index}>
                    <h4 className={'postName'}>{post.name}</h4>
                    <img className={'postImg'} src={post.avatar}/>
                    <h6 className={'postContext'}>{post.context}</h6>
                    <p className={'postLike'}>
                        <span onClick={() => dispatch(increatePostLike(index))}>👍</span>
                        <span style={{ margin: '0 5px' }}>{post.likes}</span>
                        <span onClick={() => dispatch(decreasePostLike(index))}>👎</span>
                    </p>
                </div>
            ))}

        </div>
    );
};

export default Content;