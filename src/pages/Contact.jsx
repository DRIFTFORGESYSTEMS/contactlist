import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { ContactCard } from "../components/ContactCard";
import { ConfirmDeleteModal } from "../components/ConfirmDeleteModal";
import { loadContacts, deleteContact } from "../actions";

export const Contact = () => {
  const { store, dispatch } = useGlobalReducer();
  const [showModal, setShowModal] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);

  useEffect(() => {
    loadContacts(dispatch);
  }, [dispatch]);

  const handleDeleteClick = (id) => {
    setContactToDelete(id);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    if (contactToDelete) {
      await deleteContact(dispatch, contactToDelete);
      setContactToDelete(null);
      setShowModal(false);
    }
  };

  const handleCloseModal = () => {
    setContactToDelete(null);
    setShowModal(false);
  };

  return (
    <div className="container contact-container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark m-0">My Contact List</h2>
        <Link to="/add-contact" className="btn btn-add-contact px-4 py-2">
          Add new contact
        </Link>
      </div>

      <div className="contact-list">
        {store.contacts && store.contacts.length > 0 ? (
          store.contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onDeleteClick={handleDeleteClick}
            />
          ))
        ) : (
          <div className="text-center py-5 bg-white rounded shadow-sm border border-light">
            <i className="fa-regular fa-address-book fa-3x text-muted mb-3"></i>
            <h5 className="text-muted">No contacts found</h5>
            <p className="text-secondary-emphasis mb-4">Create a new contact to start building your list.</p>
            <Link to="/add-contact" className="btn btn-primary px-4 py-2 border-0">
              Create Contact
            </Link>
          </div>
        )}
      </div>

      <ConfirmDeleteModal
        show={showModal}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
