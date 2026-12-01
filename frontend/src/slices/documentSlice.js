import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    documents:[],
    activeDocId:null,
    loading: false,
    uploading: false
}


const documentSlice = createSlice({
    name: "documentz",
    initialState: initialState,
    reducers: {
        setDocuments(state,value){
            state.documents = value.payload;
            if(!state.activeDocId && value.payload.length>0){
                state.activeDocId = value.payload[0]._id;
            }
        },
        addDocuments(state,value){
            state.documents.unshift(value.payload);
            state.activeDocId = value.payload;
        },
        removeDocument(state,value){
            state.documents = state.documents.filter( (doc) => doc._id != value.payload );
            if(state.activeDocId === value.payload){
                state.activeDocId = state.documents[0]?._id || null;
            }
        },
        setActiveDocId(state,value){
            state.activeDocId = value.payload;
        },
        setLoading(state,value){
            state.loading = value.payload;
        },
        setUploading(state,value){
            state.uploading = value.payload;
        }

    }
})

export const {setDocuments,addDocuments,removeDocument,
    setActiveDocId,setLoading,setUploading} = documentSlice.actions;

export default documentSlice.reducer;