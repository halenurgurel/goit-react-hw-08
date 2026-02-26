import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contacts/operations";
import css from "./Contact.module.css";
import toast from "react-hot-toast";

const Contact = ({ data: { id, name, number } }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteContact(id))
      .unwrap()
      .then(() => {
        toast.success(`${name} deleted from your phonebook`, {
          icon: "🗑️",
          style: {
            border: "1px solid #ff7675",
            padding: "16px",
          },
        });
      })
      .catch(() => {
        // 3. Hata bildirimi
        toast.error("Oops! Something went wrong while deleting.");
      });
  };

  return (
    <div className={css.item}>
      <div className={css.info}>
        <p>{name}</p>
        <p className={css.number}>{number}</p>
      </div>
      <button className={css.deleteBtn} onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
};
export default Contact;
