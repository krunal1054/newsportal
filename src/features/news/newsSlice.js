import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import defaultNews from "../../data/defaultNews.json";
import indiaNews from "../../data/indiaNews.json";
import techNews from "../../data/techNews.json";
import sportsNews from "../../data/sportsNews.json";
import worldNews from "../../data/worldNews.json";
import entertainmentNews from "../../data/entertainmentNews.json";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const BASE_URL = "https://api.currentsapi.services/v1/search";

export const fetchLatestNews = createAsyncThunk(
  "news/fetchLatestNews",
  async ({ q = "india", category = "", page = 1 } = {}, { rejectWithValue }) => {
    try {
      // 🔥 CATEGORY → JSON FILE (NO API NECESSARY)
      switch (category) {
        case "india":
          return { articles: indiaNews.articles, total: indiaNews.articles.length };
        case "technology":
          return { articles: techNews.articles, total: techNews.articles.length };
        case "sports":
          return { articles: sportsNews.articles, total: sportsNews.articles.length };
        case "world":
          return { articles: worldNews.articles, total: worldNews.articles.length };
        case "entertainment":
          return { articles: entertainmentNews.articles, total: entertainmentNews.articles.length };
      }

      // 🔥 API URL
      const url = `${BASE_URL}?keywords=${encodeURIComponent(q)}&language=en&apiKey=${API_KEY}`;

      const res = await fetch(url);
      const data = await res.json();

      if (!data.news) throw new Error("Invalid API Response");

      return {
        articles: data.news,
        total: data.news.length
      };
    } catch (err) {
      // 🔥 API Failed → DEFAULT JSON LOAD
      return rejectWithValue({
        articles: defaultNews.articles,
        total: defaultNews.articles.length,
        error: "API failed → showing offline JSON news"
      });
    }
  }
);

const newsSlice = createSlice({
  name: "news",
  initialState: {
    articles: [],
    total: 0,
    status: "idle",
    error: null,
    q: "",
    category: "",
    page: 1
  },

  reducers: {
    setQuery(state, action) {
      state.q = action.payload;
      state.page = 1;
    },
    setCategory(state, action) {
      state.category = action.payload;
      state.page = 1;
    },
    setPage(state, action) {
      state.page = action.payload;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchLatestNews.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchLatestNews.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.articles = action.payload.articles;
        state.total = action.payload.total;
      })
      .addCase(fetchLatestNews.rejected, (state, action) => {
        state.status = "failed";
        state.articles = action.payload.articles;
        state.total = action.payload.total;
        state.error = action.payload.error;
      });
  }
});

export const { setQuery, setCategory, setPage } = newsSlice.actions;
export default newsSlice.reducer;
