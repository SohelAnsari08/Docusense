import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice";
import documentReducer from "../slices/documentSlice";
import chatReducer from "../slices/chatSlice";

const rootReducer = combineReducers({
    auth: authReducer,
    document: documentReducer,
    chat: chatReducer
});

export default rootReducer;