import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    themeMode: "light",
    title: {
        mainTitle: "Dashboard",
        subTitle: ""
    }
};

export const ThemeSlice = createSlice({
    name: "theme",
    initialState: initialState,
    reducers: {
        setThemeMode: (state, action) => {
            state.themeMode = action.payload;
        },
        setTitle: (state, action) => {
            state.title.mainTitle = action.payload.title;
            state.title.subTitle = action.payload.subTitle;
        },
    }
})
export const { setThemeMode, setTitle } = ThemeSlice.actions

export default ThemeSlice.reducer