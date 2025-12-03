import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: {count:0},
    reducers:{
        incrementCount: (state) => {
            state.count += 1;

        },
        decrementCount: (state) => {
            state.count -= 1;
        },
        resetCount: (state) => {
            state.count = 0;
        },
    }
});

export const {incrementCount, decrementCount, resetCount} = counterSlice.actions;

export default counterSlice.reducer;