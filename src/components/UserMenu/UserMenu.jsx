import { useDispatch, useSelector } from "react-redux";
import { selectUser } from "../../redux/auth/selectors";
import { logOut } from "../../redux/auth/operations";
import css from "./UserMenu.module.css";
import toast from "react-hot-toast";

const UserMenu = () => {
  const dispatch = useDispatch();
  //get the name of the user from the state
  const user = useSelector(selectUser);
  const handleLogout = () => {
    dispatch(logOut())
      .unwrap()
      .then(() => {
        toast("See you later!", {
          icon: "👋",
          style: {
            borderRadius: "10px",
            background: "#2d3436",
            color: "#fff",
          },
        });
      })
      .catch(() => {
        toast.error("Logout failed. Please try again.");
      });
  };

  return (
    <div className={css.container}>
      <p className={css.userName}>
        Welcome, <span className={css.nameSpan}>{user.name}</span>
      </p>
      <button className={css.button} type="button" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};
export default UserMenu;
