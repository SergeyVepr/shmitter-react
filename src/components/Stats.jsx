import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {DECREASE, INCREASE} from "../app/features/statsSlice.js";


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
                        dispatch(INCREASE("followers"));
                    }}

                    onContextMenu={event => {
                        event.preventDefault();
                        dispatch(DECREASE("followers"));
                    }}
                >Followers: {stats.followers}</div>
                <div
                    onClick={() => {
                        dispatch(INCREASE("following"));
                    }}

                    onContextMenu={event => {
                        event.preventDefault();
                        dispatch(DECREASE("following"));
                    }}
                >Following: {stats.following}</div>
            </div>
        </div>
    );
};

export default Stats;