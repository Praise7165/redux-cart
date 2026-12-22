import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "user",
  initialState: { name: "" },
  reducers: {
    setName(state, action) {
      state.name = action.payload;
    },
  },
});

export const { setName } = userSlice.actions;

export const selectUserName = (state) => state.user.name;

export default userSlice.reducer;
