const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");

// uploading a function
const uploadPdfToCloud = async(fileBuffer,fileName) => {
    try{
        const cleanFileName = `${Date.now()}_${fileName.replace(/\.[^/.]+$/, "")}`

        // Cloudinary upload_stream requires piping the buffer stream
        const uploadResult = await new Promise((resolve,reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    resource_type: "raw", // Required for non-image files like PDFs
                    folder: "rag_documents",
                    public_id: cleanFileName,
                },
                (error,result) => {
                    if(error) return reject(error);
                    resolve(result);
                }
            );

            streamifier.createReadStream(fileBuffer).pipe(stream);
        });

        return uploadResult;
    }catch(error){
        console.error("Cloudinary Upload Error:", error);
        throw new Error(error.message || "Failed to upload PDF to Cloudinary");
    }
}

// Deleting a file from cloud
const deletePdfFromCloud = async(publicId) => {
    try{
        if(!publicId){
            return null;
        }

        const result = await cloudinary.uploader.destroy(publicId,{resource_type:"raw"});

        return result;
    }catch(error){
        console.error("Cloudinary Delete Error:", error);
        throw new Error(error.message || "Failed to delete PDF from Cloudinary");
    }
}

module.exports = {uploadPdfToCloud,deletePdfFromCloud};