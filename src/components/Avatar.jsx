import {useDispatch, useSelector} from "react-redux";
import {CHANGE_AVATAR, CHANGE_NAME} from "../app/features/userSlice.js";

const Avatar = ({size}) => {
    const {avatar, name} = useSelector((state) => state.user);
    const dispatch = useDispatch();

    return (
        <img
            onClick={() => {
                const input = prompt('Enter new avatar id (numbers only)');
                const id = Number(input);
                if (!isNaN(id) && input.trim() !== '') {
                    dispatch(CHANGE_AVATAR({ num: id }));
                } else {
                    alert('Please enter a valid numeric ID');
                }
            }}

            onContextMenu={e => {
                e.preventDefault();
                const name = prompt('Enter new name');
                dispatch(CHANGE_NAME(name));
            }}
            className={`user-avatar ${size ?? ''}`}
            src={avatar}
            alt={name}
        />
    );
};

export default Avatar;