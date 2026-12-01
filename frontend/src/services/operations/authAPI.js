import toast from "react-hot-toast";
import { setToken, setUser, setLoading, setSignupData } from "../../slices/authSlice";
import { apiConnector } from "../apiConnector";
import { authEndPoints } from "../apis";

const {SENDOTP_API,LOGIN_API,SIGNUP_API,LOGOUT_API,GETUSER_API} = authEndPoints;

export const sendOTP = (email, navigate) => {
    return async(dispatch) => {
        const toastId = toast.loading("Sending API");
        dispatch(setLoading(true));
        try{
            const response = await apiConnector(
                'POST', 
                SENDOTP_API,
                {email},
            );
            
            if(!response){
                throw new Error("Error in Sending OTP")
            }

            if(!response.data.success){
                throw new Error(response.data.message || "OTP Send Failed");
            }

            toast.success("OTP Sent Successfully");
            if(navigate) navigate("/verify-email");

        }catch(error){
            console.log("Send OTP error", error.message);
            toast.error("Cound Not Send OTP");
        }finally{
            dispatch(setLoading(false));
            toast.dismiss(toastId);
        }
    }
}

export const signUp = (firstName,lastName,email,password,confirmPassword,otp, navigate) => {
    return async(dispatch) => {
        const toastId = toast.loading("Creating Account,Please Wait...");
        dispatch(setLoading(true));
        try{

            const response = await apiConnector(
                "POST",
                SIGNUP_API,
                {
                    firstName,
                    lastName,
                    email,
                    password,
                    confirmPassword,
                    otp
                }
            );

            // validate response
            if(!response || !response.data.success){
                throw new Error(response.data.message || "Signup Failed, try again");
            }
            
            if(response.data.token){
                dispatch(setToken(response.data.token));
                localStorage.setItem("token", JSON.stringify(response.data.token));
            }

            if(response.data.user){
                dispatch(setUser(response.data.user));
                localStorage.setItem("user", JSON.stringify(response.data.user));
            }

            toast.success("Account Created Successfully");
            // navigate("/home");

        }catch(error){
            console.log("Signup Failed:", error.message);
            toast.error("Signup Failed, try again")
        }finally{
            dispatch(setLoading(false));
            toast.dismiss(toastId);
        }
    }
}

export const login = (email,password,navigate) => {
    return async(dispatch) => {
        const toastId = toast.loading("Signing in...")
        dispatch(setLoading(true));

        try{
            const response = await apiConnector(
                "GET",
                LOGIN_API,
                {
                    email,
                    password
                }
            )
            
            if(!response || !response.data.success){
                throw new Error(response.data.message || "Login Failed, try again");
            }

            if(response.data.token){
                dispatch(setToken(response.data.token));
                localStorage.setItem("token", JSON.stringify(response.data.token));
            }
                
            if(response.data.user){
                dispatch(setUser(response.data.user));
                localStorage.setItem("user", JSON.stringify(response.data.user));
            }

            
            toast.success("Signing Successfully");
            // navigate("/home")


        }catch(error){
            console.log("Error in Login:",error.response?.data?.message);
            toast.error("Login Failed");
        }finally{
            dispatch(setLoading(false));
            toast.dismiss(toastId);
        }
    }
}

export const logout = (navigate) => {
    return async(dispatch) => {
        try{
            await apiConnector(
                "GET",
                LOGOUT_API
            )
        }catch(error){
            console.log("Error in Logout", error.message);
        }finally{
            dispatch(setToken(null));
            dispatch(setUser(null));
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            toast.success("Logout Successfully");
            // navigate("/")
        }
    }
}

