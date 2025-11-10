import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Token {
  id: string;
  name: string;
  price: number;
  change: number;
}

interface TokenState {
  tokens: Token[];
}

const initialState: TokenState = {
  tokens: [],
};

const tokenSlice = createSlice({
  name: "token",
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
    },
    updateTokenPrice: (
      state,
      action: PayloadAction<{ id: string; price: number; change: number }>
    ) => {
      const token = state.tokens.find((t) => t.id === action.payload.id);
      if (token) {
        token.price = action.payload.price;
        token.change = action.payload.change;
      }
    },
  },
});

export const { setTokens, updateTokenPrice } = tokenSlice.actions;

// 👇 THIS LINE IS THE IMPORTANT FIX
export default tokenSlice.reducer;
