import toast from "react-hot-toast";
import {queryEndPoints} from "../apis";
import { apiConnector } from "../apiConnector";
import {
    setMessages,
    addUserMessage,
    appendStreamToken,
    setStreamSources,
    setIsStreaming,
    setLoadingHistory,
} from "../../slices/chatSlice";

const {GETCHATHISTORY_API,QUERY_API} = queryEndPoints;

export const fetchHistory = (documentId, token) => {
    return async(dispatch) => {
        dispatch(setLoadingHistory(true));
        try{

            const response = await apiConnector(
                "GET",
                `${GETCHATHISTORY_API}/${documentId}`,
                null,
                {
                    Authorization: `Bearer ${token}`
                }
            );

            if(!response || !response.data.success){
                throw new Error("Error while fetching ChatHistory");
            }

            dispatch(setMessages(response.data.messages));

        }catch(error){
            console.log("Error in Fetching the History:", error);
            dispatch(setMessages([]));
        }finally{
            dispatch(setLoadingHistory(false));
        }
    }
}

export const askquestion = ({documentId,question,token,signal}) => {
    return async(dispatch) => {
        dispatch(addUserMessage(question));
        try{    
            const response = await fetch(QUERY_API, {
                method: "POST",
                credentials: "include",
                headers:{
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({
                    documentId, question
                }),
                signal
            })

            if (!response.ok) {
                throw new Error("Failed to get response from DocuSense");
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder("utf-8");
            let buffer = "";

            while(true){
                const {value, done} = await reader.read();
                if(done) break;

                buffer += decoder.decode(value,{stream:true});
                const lines = buffer.split("\n");
                buffer = lines.pop() || "";

                for(const line of lines){
                    const trimmed = line.trim();

                    if(!trimmed.startsWith("date:")) continue;

                    const payload = trimmed.replace(/^data:\s*/, "");
                    if (payload === "[DONE]") {
                        dispatch(setIsStreaming(false));
                        return;
                    }

                    try {
                        const parsed = JSON.parse(payload);
                        if (parsed.sources) dispatch(setStreamSources(parsed.sources));
                        if (parsed.token) dispatch(appendStreamToken(parsed.token));
                    } catch {
                        dispatch(appendStreamToken(payload));
                    }
                }
            }

        }catch(error){
            if (error.name !== "AbortError") {
                toast.error(error.message || "Streaming error");
            }
        }finally{
            dispatch(setIsStreaming(false));
        }
    }
}