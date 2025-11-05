import { useSelector } from "react-redux";
import { contactsSelector } from "../../features/contactsSlice";
import Item from "./Item";

function List() {
  const contacts = useSelector(contactsSelector.selectAll);

  return (
    <ul>
      {contacts.map((contact) => (
        <Item key={contact.id} item={contact} />
      ))}
    </ul>
  );
}

export default List;
