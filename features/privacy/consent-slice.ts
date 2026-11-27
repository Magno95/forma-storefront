import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ConsentChoice = "granted" | "denied";

const initialState: { choice: ConsentChoice | null; preferencesOpen: boolean } = {
  choice: null,
  preferencesOpen: false,
};

const consentSlice = createSlice({
  name: "consent",
  initialState,
  reducers: {
    consentRead(state, action: PayloadAction<ConsentChoice | null>) {
      state.choice = action.payload;
    },
    consentPreferencesSet(state, action: PayloadAction<boolean>) {
      state.preferencesOpen = action.payload;
    },
  },
});

export const { consentRead, consentPreferencesSet } = consentSlice.actions;
export const consentReducer = consentSlice.reducer;
