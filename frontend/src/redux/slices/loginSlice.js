import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 1 Login-User email and password (credentials)
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/login-user",
        credentials
      );
      // Otp required
      if (res.data?.status === "Success" && res.data?.tempToken) {
        localStorage.setItem("tempToken", res.data.tempToken);
        return {
          otpPending: true,
          tempToken: res.data.tempToken,
          message: res.data?.message || "Otp sent to your email",
        };
      }
      return rejectWithValue("Unexpected response from server");
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// 2. OTP Verification
export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async ({ otp }, { rejectWithValue }) => {
    try {
      const tempToken = localStorage.getItem("tempToken");
      if (!tempToken)
        return rejectWithValue("Session expired. please log in again.");
      const res = await axios.post(
        "http://localhost:5000/api/verify-otp",
        { otp },
        { headers: { Authorization: `Bearer ${tempToken}` } }
      );
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.removeItem("tempToken");
        // localStorage.setItem("user", JSON.stringify(res.data.user));  // <-- Save user

        return {
          otpPending: false,
          user: res.data.user,
          token: res.data.token,
          message: res.data?.message || "OTP Verification Successful",
        };
      }
      return rejectWithValue("Failed to verify Otp.");
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const resendOtp = createAsyncThunk(
  "auth/resendOtp",
  async (_, { rejectWithValue }) => {
    try {
      const tempToken = localStorage.getItem("tempToken");
      if (!tempToken)
        return rejectWithValue("Session expired. please log in again.");
      const res = await axios.post(
        "http://localhost:5000/api/resend-otp",
        {},
        { headers: { Authorization: `Bearer ${tempToken}` } }
      );
      return {
        message: res.data?.message || "OTP resent successfully",
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

//  Initial State
const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  tempToken: localStorage.getItem("tempToken") || null,
  email: null,
  otpPending: false,
  loading: false,
  error: null,
  message: null,
};

// Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.tempToken = null;
      state.otpPending = false;
      localStorage.removeItem("token");
      localStorage.removeItem("tempToken");
    },
    clearAuthMessage: (state) => {
      state.message = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder

      // 🔑 LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.otpPending = action.payload.otpPending;
        state.tempToken = action.payload.tempToken || null;
        state.email = action.payload.email || null;
        state.token = action.payload.token || null;
        state.user = action.payload.user || null;
        state.message = action.payload.message;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 📩 VERIFY OTP
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.otpPending = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.tempToken = null;
        state.message = action.payload.message;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Resend Otp
      .addCase(resendOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(resendOtp.fulfilled, (state, action) =>{
        state.loading = false
        state.message = action.payload.message
      })
      .addCase(resendOtp.rejected, (state, action) =>{
      state.loading = false
      state.error = action.payload
      })
      ;
  },
});

export const { logout, clearAuthMessage } = authSlice.actions;
export default authSlice.reducer;
