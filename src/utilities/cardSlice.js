import { createSlice } from "@reduxjs/toolkit";

const cardSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    removeItem: (state) => {
      state.items.pop();
    },
    clearCart: (state) => {
      // we have 2 ways to empty 
      // 1st way
      // state.items.length = 0;

      // 2nd way if we do 2nd way then not pass the state args. like: clearCart: () => {return ({ items : [] })}
      return ({ items : [] })
    },
  },
});

export const { addItem, removeItem, clearCart } = cardSlice.actions;

export default cardSlice.reducer;
