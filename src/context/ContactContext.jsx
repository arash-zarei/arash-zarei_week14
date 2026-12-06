import { createContext, useReducer, useState } from "react";
import { reducer } from "../reducer/reducers";

// eslint-disable-next-line react-refresh/only-export-components
export const ContactContext = createContext();

const initialState = (() => {
  try {
    return JSON.parse(localStorage.getItem("contacts")) || [];
  } catch {
    return [];
  }
})();

function ContactProvider({ children }) {
  const [contactsList, dispatch] = useReducer(reducer, initialState);
  const [selectGroup, setSelectGroup] = useState(false);
  const [search, setSearch] = useState("");

  const filteredContacts = contactsList.filter((contact) =>
    `${contact.name} ${contact.email} ${contact.phone} ${contact.job}`
      .toLowerCase()
      .includes(search.toLowerCase().trim()),
  );

  return (
    <ContactContext.Provider
      value={{
        contactsList,
        dispatch,
        selectGroup,
        setSelectGroup,
        search,
        setSearch,
        filteredContacts,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}

export default ContactProvider;
