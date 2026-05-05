import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  routes: [
    { id: 1, route: '№1', hours: '06:00-22:00', path: 'Вокзал - Рынок' },
    { id: 2, route: '№5', hours: '07:00-20:00', path: 'Микрорайон - ЦУМ' },
  ]
};

const transportSlice = createSlice({
  name: 'transport',
  initialState,
  reducers: {},
});

export default transportSlice.reducer;