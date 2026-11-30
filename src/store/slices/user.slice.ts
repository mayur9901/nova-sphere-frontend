import { createSlice } from "@reduxjs/toolkit";

const initialState: {
  user: {
    id: "";
    name: "";
    username: "";
    email: "";
    avatarUrl: string | null;
  };
  isAuthenticated: boolean;
} = {
  user: {
    id: "",
    name: "",
    username: "",
    email: "",
    avatarUrl: null,
  },
  isAuthenticated: false,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    clearUser: (state) => {
      state.user = {
        id: "",
        name: "",
        username: "",
        email: "",
        avatarUrl: null,
      };
      state.isAuthenticated = false;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
