import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    messages: [],
    currentSources: [],
    selectedPage: null,
    isStreaming: false,
    loadingHistory: false,
};

const chatSlice = createSlice({
    name: "chat",
    initialState: initialState,
    reducers:{
        setMessages(state,value){
            state.messages = value.payload;
            const lastAi = [...action.payload]
                .reverse()
                .find((m) => m.role === "assistant" && m.sources?.length);
            state.currentSources = lastAi ? lastAi.sources : [];
        },
        addUserMessage(state,value){
            state.messages.push({
                _id: Date.now().toString(),
                role: "user",
                content: value.payload
            });
            state.messages.push({
                _id: `${Date.now()}-ai`,
                role: "assistant",
                content: "",
                sources: [],
            });
            state.isStreaming = true;
        },
        appendStreamToken(state, action) {
            const lastMsg = state.messages[state.messages.length - 1];
            if (lastMsg && lastMsg.role === "assistant") {
                lastMsg.content += action.payload;
            }
        },
        setStreamSources(state, action) {
            state.currentSources = action.payload;
            const lastMsg = state.messages[state.messages.length - 1];
            if (lastMsg && lastMsg.role === "assistant") {
                lastMsg.sources = action.payload;
            }
        },
        setIsStreaming(state, action) {
            state.isStreaming = action.payload;
        },
        setSelectedPage(state, action) {
            state.selectedPage = action.payload;
        },
        setLoadingHistory(state, action) {
            state.loadingHistory = action.payload;
        },
    },
});

export const {
    setMessages,
    addUserMessage,
    appendStreamToken,
    setStreamSources,
    setIsStreaming,
    setSelectedPage,
    setLoadingHistory,
} = chatSlice.actions;

export default chatSlice.reducer;