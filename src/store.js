export const initialStore = () => {
  return {
    contacts: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'set_contacts':
      return {
        ...store,
        contacts: action.payload
      };
    case 'add_contact':
      return {
        ...store,
        contacts: [...store.contacts, action.payload]
      };
    case 'update_contact':
      return {
        ...store,
        contacts: store.contacts.map(item => item.id === action.payload.id ? action.payload : item)
      };
    case 'delete_contact':
      return {
        ...store,
        contacts: store.contacts.filter(item => item.id !== action.payload)
      };
    default:
      throw Error('Unknown action.');
  }
}
