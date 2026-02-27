import LoginForm from "../../components/LoginForm/LoginForm";
import css from "./LoginPage.module.css";

const LoginPage = () => {
  return (
    <div className={css.container}>
      <h1 className={css.title}>Login to your account</h1>
      <LoginForm />
    </div>
  );
};
export default LoginPage;
