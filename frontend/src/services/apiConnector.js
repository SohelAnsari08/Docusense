import axios from "axios";

export const axiosInstance = axios.create({
    withCredentials: true,
});

export const apiConnector = async (method, url, bodyData, headers, params) => {
    try {
        // console.log("API calling")
        const response = await axiosInstance({
            method: method,
            url: url,
            data: bodyData ? bodyData : null, 
            headers: headers ? headers : {},
            params: params ? params : {}
        });
        // console.log("API CAlled:", response);

        return response;
        
    } catch (err) {
        console.log("Error in API Connector:", err.message);
        throw err; 
    }
};