import {
  useEffect,
  useState,
} from "react";

import {

  addContact,
  getContacts,
  deleteContact,

} from "../../api/contactApi";

function Contacts() {

  const [contacts, setContacts] =
    useState([]);

  const [formData, setFormData] =
    useState({

      name: "",
      phone: "",
      relationship: "",

    });

  /* LOAD CONTACTS */

  async function loadContacts() {

    try {

      const data =
        await getContacts();

      setContacts(data);

    } catch (error) {

      console.log(error);

    }

  }

  useEffect(() => {

    loadContacts();

  }, []);

  /* INPUT CHANGE */

  function handleChange(event) {

    const { name, value } =
      event.target;

    setFormData({

      ...formData,

      [name]: value,

    });

  }

  /* ADD CONTACT */

  async function handleSubmit(event) {

    event.preventDefault();

    try {

      await addContact(formData);

      setFormData({
        name: "",
        phone: "",
        relationship: "",
      });

      loadContacts();

    } catch (error) {

      alert("Failed to add contact");

    }

  }

  /* DELETE */

  async function handleDelete(id) {

    try {

      await deleteContact(id);

      loadContacts();

    } catch (error) {

      alert("Delete failed");

    }

  }

  return (

    <div className="contacts-page">

      <div className="contacts-card">

        <h1>Emergency Contacts</h1>

        {/* FORM */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="relationship"
            placeholder="Relationship"
            value={formData.relationship}
            onChange={handleChange}
          />

          <button className="auth-btn">
            Add Contact
          </button>

        </form>

        {/* CONTACT LIST */}

        <div className="contacts-grid">

          {contacts.map((contact) => (

            <div
              key={contact._id}
              className="contact-box"
            >

              <h3>{contact.name}</h3>

              <p>{contact.phone}</p>

              <p>{contact.relationship}</p>

              <button
                className="delete-btn"
                onClick={() =>
                  handleDelete(contact._id)
                }
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Contacts;