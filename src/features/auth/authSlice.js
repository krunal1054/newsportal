import { createSlice } from '@reduxjs/toolkit';
const USER_KEY = 'newsapp_user_v2';
const saved = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
const initialState = saved || { user:null, token:null, isAuthenticated:false };
const slice = createSlice({
  name:'auth',
  initialState,
  reducers:{
    registerSuccess(state, action){
      const token = Math.random().toString(36).slice(2);
      state.user = action.payload;
      state.token = token;
      state.isAuthenticated = true;
      localStorage.setItem(USER_KEY, JSON.stringify(state));
    },
    loginSuccess(state, action){
      const token = Math.random().toString(36).slice(2);
      state.user = action.payload;
      state.token = token;
      state.isAuthenticated = true;
      localStorage.setItem(USER_KEY, JSON.stringify(state));
    },
    logout(state){
      state.user = null; state.token = null; state.isAuthenticated = false;
      localStorage.removeItem(USER_KEY);
    },
    updateProfile(state, action){
      state.user = {...state.user, ...action.payload};
      localStorage.setItem(USER_KEY, JSON.stringify(state));
    }
  }
});
export const { registerSuccess, loginSuccess, logout, updateProfile } = slice.actions;
export default slice.reducer;
