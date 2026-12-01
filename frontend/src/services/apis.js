const BASE_URL = process.env.REACT_APP_BASE_URL;

// AUTH ENDPOINTS
export const authEndPoints = {
    SENDOTP_API: BASE_URL + '/auth/send-otp',
    LOGIN_API: BASE_URL + '/auth/login',
    SIGNUP_API: BASE_URL + '/auth/signup',
    LOGOUT_API: BASE_URL + "/auth/logout",
    GETUSER_API: BASE_URL + "/auth/get-user"
}

// DOCUMENT ENDPOINTS
export const documentEndPoints = {
    UPLOAD_DOCUMENT_API: BASE_URL + '/document/upload',
    GET_USERDOCUMENT_API: BASE_URL + "/document/getUserDocument",
    DELETEDOCUMENT_API: BASE_URL + "/document",
}

// QUERY ENDPOINTS
export const queryEndPoints = {
    GETCHATHISTORY_API: BASE_URL + "/document/chat", 
    QUERY_API: BASE_URL + "/query/askquestion",
}