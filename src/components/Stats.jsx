import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {CHANGE_STATS} from "../app/features/statsSlice.js";


const Stats = () => {
    const stats = useSelector((state) => state.stats);
    const name = useSelector((state) => state.user.name);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => {
                        dispatch(CHANGE_STATS("followers", 1));
                    }}

                    onContextMenu={event => {
                        event.preventDefault();
                        dispatch(CHANGE_STATS("followers", -1));
                    }}
                >Followers: {stats.followers}</div>
                <div
                    onClick={() => {
                        dispatch(CHANGE_STATS("following", 1));
                    }}

                    onContextMenu={event => {
                        event.preventDefault();
                        dispatch(CHANGE_STATS("following", -1));
                    }}
                >Following: {stats.following}</div>
            </div>
        </div>
    );
};

export default Stats;