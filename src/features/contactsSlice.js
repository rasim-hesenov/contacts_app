import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

export const contactsAdapter = createEntityAdapter();
const initialState = contactsAdapter.getInitialState();

export const contactsSelector = contactsAdapter.getSelectors(state=>state.contacts);

export const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    addContact:contactsAdapter.addOne,
    // addContacts:contactsAdapter.addMany,
    deleteContact:contactsAdapter.removeOne,
  },
});

export const {addContact,deleteContact} = contactsSlice.actions;
export default contactsSlice.reducer;
