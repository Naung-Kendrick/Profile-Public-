import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TMenu } from "./menuSlice";

export type TCart = TMenu & {
    quantity: number,
}

type TInitialState = {
    cartList: TCart[]
}

const initialState: TInitialState = {
    cartList: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        setCartList: (state, action: PayloadAction<TCart[]>) => {
            state.cartList = action.payload;
        },
        addToCart: (state, action: PayloadAction<TMenu>) => {
            const menu = action.payload;
            const menuInCart = state.cartList.find(i => i.id === menu.id)
            if (menuInCart) {
                menuInCart.quantity += 1;

            }else {
                state.cartList.push({...menu, quantity: 1});
            }
        },
    }
})

export const {setCartList, addToCart} = cartSlice.actions;
export default cartSlice.reducer;