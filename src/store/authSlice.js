// src/store/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  isAuthenticated: false,
  token: null,
  user: null, // user object: { id, username, email, firstName, lastName, gender, image, role }
};

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      // action.payload should be { user: {...}, token: '...' }
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },
  },
});

// Export actions and reducer
export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
