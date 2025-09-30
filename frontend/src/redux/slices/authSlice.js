import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Get authenticated user or token from localstorage
const storedUser = localStorage.getItem("user");

// get authenticated or logged in user
const user = storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;
const token = localStorage.getItem("token")

// get initial states
const initialState = {
  user: user || null,
  token: token || null,
  loading: false,
  error: null,
};

// Register slice function
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, thunkApi) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/register-user",
        userData
      );
      return res.data.userDetails; // Fall back frm backend if userDetail's isn't returned
    } catch (e) {
      const message =
        e.response?.data?.message || e.message || "Registration failed!";
      return thunkApi.rejectWithValue(message);
    }
  }
);


// thunk function to get single user details by id
export const getSingleUser = createAsyncThunk(
  "auth/getSingleUser",
  async (id, thunkApi) => {
    const state = thunkApi.getState();
    try {
      const res = await axios.get(
        `http://localhost:5000/api/user/fetch-user/${id}`,
        {
          headers: {
            Authorization: `Bearer ${state.auth.token}`,
          },
        }
      );
      return res.data.userDetails;
    } catch (e) {
      return thunkApi.rejectWithValue(e.response.message);
    }
  }
);

// create authSlice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthState: (state) => {
      state.user = null;
      state.token = null
      state.error = null;
      state.loading = false;
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    },

    logout(state){
      localStorage.removeItem("user")
      localStorage.removeItem("token")
      state.user = null
      state.token = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.user = null; // prevent stale user data
      })
  },
});

export const { clearAuthState, logout } = authSlice.actions;
export default authSlice.reducer;
