import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = [
  /*
  { id: 1, name: "Clicks", value: 0, step: 1 },
  { id: 2, name: "XP", value: 10, step: 5 }
*/
];

const countersSlice = createSlice({
  name: "counters",
  initialState: [],
  reducers: {
    addCounter(state, action) {
      const newCounter = {
        id: nanoid(),
        name: action.payload.name,
        value: 0,
        step: action.payload.step,
      };
      state.push(newCounter);
    },
    removeCounter(state, action) {
      return state.filter((counter) => counter.id !== action.payload);
    },
    increment(state, action) {
      const counter = state.find((counter) => counter.id === action.payload);
      if (counter) {
        counter.value += counter.step;
      }
    },
    decrement(state, action) {
      const counter = state.find((counter) => counter.id === action.payload);
      if (counter) {
        counter.value -= counter.step;
      }
    },
    updateStep(state, action) {
      const { id, step } = action.payload;
      const counter = state.find((counter) => counter.id === id);
      if (counter) {
        counter.step = step;
      }
    },
    boostCounter(state, action) {
      const counter = state.find((counter) => counter.id === action.payload);
      if (counter) {
        counter.value *= 2;
      }
    },
  },
});
export const {
  addCounter,
  removeCounter,
  increment,
  decrement,
  updateStep,
  boostCounter,
} = countersSlice.actions;
export default countersSlice.reducer;
