
import { createSlice } from "@reduxjs/toolkit";
import { userInfo } from "../Services/Tokeservices";
let user_role = JSON.parse(userInfo)?.Role;

interface CounterState {
    Navigation_page: String;
}

const initialState: CounterState = {
    Navigation_page: user_role == "Admin" ? "Dashboard" : "Home",
};

const counterSlice = createSlice({
    name: "counter",
    initialState,

    reducers: {

        Getnavigation: (state) => {
            state.Navigation_page;


        },
        Setnavigation: (state, action) => {
            console.log(action.payload + "name store")
            state.Navigation_page = action?.payload || action?.payload?.name || window.location.pathname.split("/")[2];
        },



    },
});

export const { Setnavigation } = counterSlice.actions;

export default counterSlice.reducer;
