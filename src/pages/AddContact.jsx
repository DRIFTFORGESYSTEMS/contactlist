import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { addContact, updateContact, loadContacts } from "../actions";

export const AddContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    if (id) {
      if (!store.contacts || store.contacts.length === 0) {
        loadContacts(dispatch);
      } else {
        const contact = store.contacts.find((item) => item.id === parseInt(id));
        if (contact) {
          setName(contact.name);
          setEmail(contact.email);
          setPhone(contact.phone);
          setAddress(contact.address);
          const savedAvatar = localStorage.getItem(`avatar-${contact.id}`);
          if (savedAvatar) {
            setAvatar(savedAvatar);
          }
        }
      }
    }
  }, [id, store.contacts, dispatch]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const contactData = { name, email, phone, address };
    if (id) {
      await updateContact(dispatch, id, contactData);
      if (avatar) {
        localStorage.setItem(`avatar-${id}`, avatar);
      } else {
        localStorage.removeItem(`avatar-${id}`);
      }
      navigate("/");
    } else {
      const newContact = await addContact(dispatch, contactData);
      if (newContact && avatar) {
        localStorage.setItem(`avatar-${newContact.id}`, avatar);
      }
      navigate("/");
    }
  };

  return (
    <div className="container form-container py-5" style={{ maxWidth: "700px" }}>
      <h2 className="text-center fw-bold mb-4 text-dark">
        {id ? "Update contact" : "Add a new contact"}
      </h2>
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded shadow-sm border border-light">
        <div className="mb-3">
          <label className="form-label fw-semibold text-secondary">Full Name</label>
          <input
            type="text"
            className="form-control py-2"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold text-secondary">Email</label>
          <input
            type="email"
            className="form-control py-2"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold text-secondary">Phone</label>
          <input
            type="tel"
            className="form-control py-2"
            placeholder="Enter phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold text-secondary">Address</label>
          <input
            type="text"
            className="form-control py-2"
            placeholder="Enter address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="form-label fw-semibold text-secondary">Profile Picture</label>
          <input
            type="file"
            className="form-control py-2"
            accept="image/*"
            onChange={handleImageChange}
          />
          {avatar && (
            <div className="mt-3 text-center">
              <img
                src={avatar}
                alt="Preview"
                className="rounded-circle"
                style={{ width: "100px", height: "100px", objectFit: "cover" }}
              />
            </div>
          )}
        </div>
        <button type="submit" className="btn btn-save w-100 py-2 fw-semibold mb-3">
          save
        </button>
        <div className="text-start">
          <Link to="/" className="text-decoration-underline link-back">
            or get back to contacts
          </Link>
        </div>
      </form>
    </div>
  );
};
