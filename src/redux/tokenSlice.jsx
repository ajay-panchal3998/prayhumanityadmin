import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    token: "",
    userDetails: {
        name: "",
        role: "",
        email: "",
        admin_id: ""
    },
    userRoutes: []
};

export const ThemeSlice = createSlice({
    name: "token",
    initialState: initialState,
    reducers: {
        setToken: (state, action) => {
            state.token = action.payload;
        },
        setUserDetails: (state, action) => {
            state.userDetails = action.payload;
        },
        setUserRoutes: (state, action) => {
            state.userRoutes = action.payload;
        },
    }
})
export const { setToken, setUserDetails, setUserRoutes } = ThemeSlice.actions

export default ThemeSlice.reducer