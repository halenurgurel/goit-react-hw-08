import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

//Get /contacts
export const fetchContacts = createAsyncThunk(
  "/contacts/fetchAll",
  async (_, thunkAPI) => {
    try {
      const response = await axios.get("/contacts");
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//add /contacts
export const addContact = createAsyncThunk(
  "/contacts/addContact",
  async (newContact, thunkAPI) => {
    try {
      const response = await axios.post("/contacts", newContact);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//Delete /contacs/:id
export const deleteContact = createAsyncThunk(
  "/contacts/deleteContact",
  async (contactId, thunkAPI) => {
    try {
      await axios.delete(`/contacts/${contactId}`);
      return { id: contactId };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
