import { configureStore } from '@reduxjs/toolkit';
import announcementsReducer from './slices/announcementsSlice';
import contactsReducer from './slices/contactsSlice';
import transportReducer from './slices/transportSlice';

export const store = configureStore({
  reducer: {
    announcements: announcementsReducer,
    contacts: contactsReducer,
    transport: transportReducer,
  },
});