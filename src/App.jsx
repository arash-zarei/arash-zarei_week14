import { useState } from "react";
import ContactList from "./components/contactList/ContactList";
import Header from "./components/header/Header";
import { ToastContainer } from "react-toastify";

function App() {
  const [contactsList, setContactsList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("contacts")) || [];
    } catch {
      return [];
    }
  });
  const [selectGroup, setSelectGroup] = useState(false);
  const [search, setSearch] = useState("");

  const filteredContacts = contactsList.filter((contact) =>
    `${contact.name} ${contact.email} ${contact.phone} ${contact.job}`
      .toLowerCase()
      .includes(search.toLowerCase().trim()),
  );

  return (
    <>
      <Header
        selectGroup={selectGroup}
        setSelectGroup={setSelectGroup}
        setContactsList={setContactsList}
        contactsList={contactsList}
        search={search}
        setSearch={setSearch}
      />
      <ContactList
        selectGroup={selectGroup}
        setSelectGroup={setSelectGroup}
        contactsList={filteredContacts}
        allContacts={contactsList}
        setContactsList={setContactsList}
      />
      <ToastContainer />
    </>
  );
}

export default App;
