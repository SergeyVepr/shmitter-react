import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {
    decreaseFollowers,
    decreaseFollowing,
    increaseFollowers,
    increaseFollowing
} from "../actions/userAction.js";

const Stats = () => {
    const {user, stats} = useSelector((state) => state);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {user.name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => {
                        dispatch(increaseFollowers(stats.followers));
                    }}

                    onContextMenu={event => {
                        event.preventDefault();
                        dispatch(decreaseFollowers(stats.followers));
                    }}
                >Followers: {stats.followers}</div>
                <div
                    onClick={() => {
                        dispatch(increaseFollowing(stats.following));
                    }}

                    onContextMenu={event => {
                        event.preventDefault();
                        dispatch(decreaseFollowing(stats.following));
                    }}
                >Following: {stats.following}</div>
            </div>
        </div>
    );
};

export default Stats;