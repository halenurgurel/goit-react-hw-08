import { useDispatch, useSelector } from "react-redux";
import ContactForm from "../../components/ContactForm/ContactForm";
import SearchBox from "../../components/SearchBox/SearchBox";
import ContactList from "../../components/ContactList/ContactList";
import { selectIsLoading, selectError } from "../../redux/contacts/selectors";
import { useEffect } from "react";
import { fetchContacts } from "../../redux/contacts/operations";
import css from "./ContactsPage.module.css";
import Loader from "../../components/Loader/Loader";

const ContactsPage = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={css.container}>
      <header className={css.header}>
        <h1 className={css.title}>Your Phone Book</h1>
      </header>

      <div className={css.sectionWrapper}>
        <ContactForm />
      </div>

      <div className={css.sectionWrapper}>
        <SearchBox />

        {isLoading && !error && <Loader />}

        {error && (
          <b className={css.statusMessage} style={{ color: "#ff7675" }}>
            Something went wrong!
          </b>
        )}

        {!isLoading && !error && <ContactList />}
      </div>
    </div>
  );
};
export default ContactsPage;
