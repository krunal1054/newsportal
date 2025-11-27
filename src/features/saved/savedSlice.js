import { createSlice } from '@reduxjs/toolkit';
const KEY = 'newsapp_saved_v1';
const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
const slice = createSlice({
  name:'saved',
  initialState: { items: saved },
  reducers:{
    saveArticle(state, action){
      const item = action.payload;
      if(!state.items.find(i=>i.id===item.id && i.title===item.title)){
        state.items.unshift(item);
        localStorage.setItem(KEY, JSON.stringify(state.items));
      }
    },
    removeArticle(state, action){
      state.items = state.items.filter(i => i.id !== action.payload);
      localStorage.setItem(KEY, JSON.stringify(state.items));
    },
    clearSaved(state){
      state.items = [];
      localStorage.removeItem(KEY);
    }
  }
});
export const { saveArticle, removeArticle, clearSaved } = slice.actions;
export default slice.reducer;
