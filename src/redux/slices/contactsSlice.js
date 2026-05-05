import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  contacts: [
    { id: 1, name: 'Диспетчер маршруток', phone: '+996 555 111111' },
    { id: 2, name: 'Скорая помощь', phone: '103' },
    { id: 3, name: 'Милиция', phone: '102' },
  ]
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {},
});

export default contactsSlice.reducer;