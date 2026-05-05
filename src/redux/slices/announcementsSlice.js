import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// GET - чтение объявлений
export const fetchAnnouncements = createAsyncThunk(
  'announcements/fetch',
  async () => {
    const response = await axios.get(`${API_URL}?_limit=8`);
    return response.data;
  }
);

// CREATE - добавление объявления
export const addAnnouncement = createAsyncThunk(
  'announcements/add',
  async (newAnnouncement) => {
    const response = await axios.post(API_URL, newAnnouncement);
    return response.data;
  }
);

// UPDATE - обновление объявления
export const updateAnnouncement = createAsyncThunk(
  'announcements/update',
  async ({ id, title, body }) => {
    const response = await axios.put(`${API_URL}/${id}`, { title, body });
    return { id, title, body: response.data.body };
  }
);

// DELETE - удаление объявления
export const deleteAnnouncement = createAsyncThunk(
  'announcements/delete',
  async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
);

const announcementsSlice = createSlice({
  name: 'announcements',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(fetchAnnouncements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnnouncements.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.map((item) => ({
          id: item.id,
          title: item.title,
          body: item.body,
          date: new Date().toLocaleDateString('ru-RU'),
        }));
      })
      .addCase(fetchAnnouncements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // CREATE
      .addCase(addAnnouncement.fulfilled, (state, action) => {
        state.items.unshift({
          id: action.payload.id,
          title: action.payload.title,
          body: action.payload.body,
          date: new Date().toLocaleDateString('ru-RU'),
        });
      })
      // UPDATE
      .addCase(updateAnnouncement.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = {
            ...state.items[index],
            title: action.payload.title,
            body: action.payload.body,
            date: new Date().toLocaleDateString('ru-RU'),
          };
        }
      })
      // DELETE
      .addCase(deleteAnnouncement.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default announcementsSlice.reducer;