import { useSelector } from "react-redux";
import { selectIsLoggedIn, selectUser } from "../../redux/auth/selectors";
import { Link } from "react-router-dom";
import css from "./HomePage.module.css";

const HomePage = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = useSelector(selectUser);

  return (
    <div className={css.container}>
      <h1 className={css.title}>
        Phone Book <span className={css.accent}>Manager</span> 📱
      </h1>
      {isLoggedIn ? (
        <>
          <p className={css.text}>
            Welcome back, <span className={css.accent}>{user.name}</span>! Your
            contacts are safe and waiting for you.
          </p>
          <Link to="/contacts" className={css.ctaButton}>
            Go to My Contacts
          </Link>
        </>
      ) : (
        <>
          <p className={css.text}>
            The easiest way to keep your contacts{" "}
            <span className={css.accent}>safe</span> and
            <span className={css.accent}> organized</span>. Join us today to
            manage your personal phone book from anywhere.
          </p>
          <Link to="/register" className={css.ctaButton}>
            Get Started Now
          </Link>
        </>
      )}
      <p>
        The easiest way to keep your contacts sade and organized. Please login
        or register to start.
      </p>
    </div>
  );
};
export default HomePage;
