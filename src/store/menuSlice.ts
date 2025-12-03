import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type TMenu = {
    id: string,
    category: string,
    title: string,
    description: string,
    image: string,
    price: number,
}

type TInitialState = {
    menuList: TMenu[],
    filterList: TMenu[],
    menuDetail: TMenu | null,
    isFetchingMenu: boolean,
}

const initialState: TInitialState = {
    menuList: [],
    filterList: [],
    menuDetail: null,
    isFetchingMenu: false,
}

const menuSlice = createSlice({
    name: "menu",
    initialState,
    reducers: {
        setMenuList: (state, action: PayloadAction<TMenu[]>) => {
            state.menuList = action.payload;
        },

        setFilterList: (state, action: PayloadAction<TMenu[]>) => {
            state.filterList = action.payload;
        },

        setMenuDetail: (state, action: PayloadAction<TMenu>) => {
            state.menuDetail = action.payload;
        },

        setIsFetchingMenu: (state, action: PayloadAction<boolean>) => {
            state.isFetchingMenu = action.payload;
        }
    }
})

export const { setMenuList, setFilterList, setMenuDetail, setIsFetchingMenu } = menuSlice.actions;

export default menuSlice.reducer;