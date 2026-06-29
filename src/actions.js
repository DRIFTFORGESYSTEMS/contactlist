const API_BASE = "https://playground.4geeks.com/contact/agendas/agenda_basicneeds";

export const loadContacts = async (dispatch) => {
  try {
    const response = await fetch(`${API_BASE}/contacts`);
    if (response.status === 404) {
      await fetch(API_BASE, { method: "POST" });
      const retryResponse = await fetch(`${API_BASE}/contacts`);
      const data = await retryResponse.json();
      dispatch({ type: "set_contacts", payload: data.contacts || [] });
      return;
    }
    if (!response.ok) {
      throw new Error("Failed to fetch contacts");
    }
    const data = await response.json();
    dispatch({ type: "set_contacts", payload: data.contacts || [] });
  } catch (error) {
    console.error(error);
  }
};

export const addContact = async (dispatch, contactData, navigate) => {
  try {
    const response = await fetch(`${API_BASE}/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactData)
    });
    if (!response.ok) {
      throw new Error("Failed to create contact");
    }
    const data = await response.json();
    dispatch({ type: "add_contact", payload: data });
    if (navigate) {
      navigate("/");
    }
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const updateContact = async (dispatch, contactId, contactData, navigate) => {
  try {
    const response = await fetch(`${API_BASE}/contacts/${contactId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactData)
    });
    if (!response.ok) {
      throw new Error("Failed to update contact");
    }
    const data = await response.json();
    dispatch({ type: "update_contact", payload: data });
    if (navigate) {
      navigate("/");
    }
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const deleteContact = async (dispatch, contactId) => {
  try {
    const response = await fetch(`${API_BASE}/contacts/${contactId}`, {
      method: "DELETE"
    });
    if (!response.ok) {
      throw new Error("Failed to delete contact");
    }
    dispatch({ type: "delete_contact", payload: contactId });
  } catch (error) {
    console.error(error);
  }
};
