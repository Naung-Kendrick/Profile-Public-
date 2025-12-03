import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./counterSlice";
import menuSlice from "./menuSlice";
import cartSlice from "./cartSlice";

const store = configureStore({
    reducer: {
        counter: counterSlice,
        menu: menuSlice,
        cart: cartSlice,
    }
});

export type AppState = ReturnType<typeof store.getState>;
export default store;