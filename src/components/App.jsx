import { useDispatch, useSelector } from "react-redux";
import { Route, Routes } from "react-router-dom";
import { selectIsRefreshing } from "../redux/auth/selectors";
import { useEffect, lazy, Suspense } from "react";
import { refreshUser } from "../redux/auth/operations";
import { Toaster } from "react-hot-toast";
import Layout from "./Layout/Layout";
import RestrictedRoute from "./RestrictedRoute";
import PrivateRoute from "./PrivateRoute";
import Loader from "./Loader/Loader";

const HomePage = lazy(() => import("../pages/HomePage/HomePage"));
const RegistrationPage = lazy(
  () => import("../pages/RegistrationPage/RegistrationPage"),
);
const LoginPage = lazy(() => import("../pages/LoginPage/LoginPage"));
const ContactsPage = lazy(() => import("../pages/ContactsPage/ContactsPage"));

const App = () => {
  const dispatch = useDispatch();
  const isRefreshing = useSelector(selectIsRefreshing);

  //check the user everytime application opened or refreshed
  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  //show loader
  if (isRefreshing) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Loader />
      </div>
    );
  }

  return (
    <Layout>
      <Toaster
        toastOptions={{
          success: {
            style: {
              background: "#0984e3",
              color: "#fff",
            },
          },
          error: {
            style: {
              background: "#ff7675",
              color: "#fff",
            },
          },
        }}
      />
      <Suspense fallback={<Loader />}>
        <Routes>
          {/*Home page*/}
          <Route path="/" element={<HomePage />} />
          {/*Registation page*/}
          <Route
            path="/register"
            element={
              <RestrictedRoute
                redirectTo="/contacts"
                component={<RegistrationPage />}
              />
            }
          />
          {/*Login Page*/}
          <Route
            path="/login"
            element={
              <RestrictedRoute
                redirectTo="/contacts"
                component={<LoginPage />}
              />
            }
          />
          {/*Contact Page*/}
          <Route
            path="/contacts"
            element={
              <PrivateRoute redirectTo="/login" component={<ContactsPage />} />
            }
          />
          {/* invalid path -> homepage */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
};
export default App;
