import React from "react";
import { Link } from "react-router-dom";
import defaultAvatar from "../assets/img/default-avatar.png";

export const ContactCard = ({ contact, onDeleteClick }) => {
  const localAvatar = localStorage.getItem(`avatar-${contact.id}`);
  const avatarSrc = localAvatar || defaultAvatar;

  return (
    <div className="card mb-3 contact-card shadow-sm border-0">
      <div className="card-body d-flex align-items-center justify-content-between p-4">
        <div className="d-flex align-items-center">
          <div className="avatar-wrapper me-4">
            <img
              src={avatarSrc}
              alt={contact.name}
              className="rounded-circle avatar-img img-fluid"
            />
          </div>
          <div className="contact-details">
            <h5 className="card-title contact-name mb-2">{contact.name}</h5>
            <p className="card-text contact-info mb-1">
              <i className="fa-solid fa-location-dot me-2 text-muted"></i>
              {contact.address}
            </p>
            <p className="card-text contact-info mb-1">
              <i className="fa-solid fa-phone me-2 text-muted"></i>
              {contact.phone}
            </p>
            <p className="card-text contact-info mb-0">
              <i className="fa-solid fa-envelope me-2 text-muted"></i>
              {contact.email}
            </p>
          </div>
        </div>
        <div className="contact-actions d-flex gap-3">
          <Link to={`/edit-contact/${contact.id}`} className="btn btn-action-edit">
            <i className="fa-solid fa-pencil"></i>
          </Link>
          <button
            onClick={() => onDeleteClick(contact.id)}
            className="btn btn-action-delete"
          >
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
