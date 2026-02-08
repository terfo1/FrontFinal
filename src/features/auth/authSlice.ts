import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../core/types";

interface AuthState {
  currentUser: User | null;
}

const initialState: AuthState = {
  currentUser: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<User>) {
      state.currentUser = action.payload;
    },
    logout(state) {
      state.currentUser = null;
    }
  }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
