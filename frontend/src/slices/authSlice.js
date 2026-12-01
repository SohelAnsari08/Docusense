import { createSlice } from "@reduxjs/toolkit";

const getStoredUser = async() => {
    try{
        const raw = localStorage.getItem("user");
        if(!raw || raw===undefined) return null;

        return JSON.parse(raw);
    }catch(err){
        return null;
    }
};

const initialState = {
    signupData: null,
    loading: false,
    token: localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null,
    user: getStoredUser(),
}

const authSlice = createSlice({
    name: "auth",
    initialState: initialState,
    reducers: {
        setSignupData(state,value){
            state.signupData = value.payload
        },
        setLoading(state,value){
            state.loading = value.payload
        },
        setToken(state,value){
            state.token = value.payload
        },
        setUser(state,value){
            state.user = value.payload
        }

    }
});

export const {setSignupData,setLoading,setToken,setUser} = authSlice.actions;
export default authSlice.reducer;