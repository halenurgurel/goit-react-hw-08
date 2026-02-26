import { createSelector } from "@reduxjs/toolkit";
import { selectNameFilter } from "../filters/selectors";

//Selector
//get raw data from the store
export const selectContacts = (state) => state.contacts.items;
export const selectIsLoading = (state) => state.contacts.isLoading;
export const selectError = (state) => state.contacts.error;

// as long as the data in the array does not change, it does not repear the filtering operation.
//it retreives the result from the memory
export const selectFilteredContacts = createSelector(
  [selectContacts, selectNameFilter], //which data we are relying on
  (contacts, filter) => {
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(filter.toLowerCase()),
    );
  },
);
