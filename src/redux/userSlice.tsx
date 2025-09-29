import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import api from "@/utils/axiosInstance";
import { User, AuthResponse, AuthError } from "@/types/user";
import { AxiosError } from "axios";
import { log } from "console";

interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  loading: false,
  error: null,
};

// 🔹 Login
export const loginUser = createAsyncThunk<
  User,
  { email: string; password: string },
  { rejectValue: string }
>("user/loginUser", async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post<AuthResponse>("auth/login", credentials);
    return data.user;
  } catch (error) {
    const err = error as AxiosError<AuthError>;
    return rejectWithValue(err.response?.data?.message || "Login failed");
  }
});

// 🔹 Register
export const registerUser = createAsyncThunk<User,{ name: string; email: string; password: string },{ rejectValue: string }>("user/registerUser", async (form, { rejectWithValue }) => {
  try {
    const { data } = await api.post<AuthResponse>("auth/register", form);
    console.log("Registered user:", data.user);
    
    return data.user;
  } catch (error) {
    const err = error as AxiosError<AuthError>;
    return rejectWithValue(err.response?.data?.message || "Signup failed");
  }
});

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Login error";
      })
      // signup
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Signup error";
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;

// Selectors
export const selectUser = (state: { user: UserState }) => state.user.user;
export const selectLoading = (state: { user: UserState }) => state.user.loading;
export const selectError = (state: { user: UserState }) => state.user.error;
