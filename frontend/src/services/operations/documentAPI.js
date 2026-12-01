import toast from "react-hot-toast";
import {documentEndPoints} from "../apis"
import { apiConnector } from "../apiConnector";
import {
    setDocuments,addDocuments,removeDocument,
    setActiveDocId,setLoading,setUploading
} from "../../slices/documentSlice";

const {UPLOAD_DOCUMENT_API,GET_USERDOCUMENT_API,DELETEDOCUMENT_API} = documentEndPoints;


export const fetchAllDocuments = (token) => {
    return async(dispatch) => {
        dispatch(setLoading(true));
        try{
            const response = await apiConnector(
                "GET",
                GET_USERDOCUMENT_API,
                null,
                {
                    Authorization: `Bearer ${token}`,
                }
            )
            
            if(!response || !response.data.success){
                throw new Error("Error while fetching Documents" || response.data.message);
            }

            dispatch(setDocuments(response.data.documents));

        }catch(error){
            console.log(error.message);
            toast.error("Failed to fetch Documents");
        }finally{
            dispatch(setLoading(false));
        }
    }
}

export const uploadDocuments = (file,token) => {
    return async(dispatch) => {
        const toastId = toast.loading(`Uploading ${file.name}...`);
        dispatch(setUploading(true));
        try{
            const formData = new FormData();
            formData.append("file",file);

            const response = await apiConnector(
                "POST", 
                UPLOAD_DOCUMENT_API, 
                formData, 
                {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${token}`,
                }
            );

            if(!response || !response.data.success){
                throw new Error("Error in Uploading the file" || response.data.message);
            }

            const newDoc = response.data.document;
            dispatch(addDocuments(newDoc));
            toast.success("PDF uploaded Successfully");

        }catch(error){
            console.log("Error in Uploading the file");
            toast.error("Failed to Upload PDF");
        }finally{
            dispatch(setUploading(false));
            toast.dismiss(toastId);
        }
    }
}

export const deleteDocument = (documentID,token) => {
    return async(dispatch) => {
        const toastId = toast.loading("Deleting document....");
        try{
            const response = await apiConnector(
                "POST",
                `${DELETEDOCUMENT_API}/${documentID}`,
                null,
                {
                    Authorization: `Bearer ${token}`
                }
            );

            if(!response || !response.data.success){
                throw new Error("Error in Deleting the Document");
            }

            dispatch(removeDocument(documentID));
            toast.success("Document Deleted Successfully");

        }catch(error){
            console.log("Error in deleting the Doc:", error.message);
            toast.error("Failed to delete the document");
        }finally{
            toast.dismiss(toastId);
        }
    }
}