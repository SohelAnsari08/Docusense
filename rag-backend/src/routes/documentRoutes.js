const express = require("express");
const router = express.Router();
const multer = require("multer");

const auth = require("../middleware/auth");
const {
    uploadDocument,
    getUserDocument,
    getDocumentChatHistory,
    deleteDocument
} = require("../controllers/documentControllers");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are supported."), false);
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB file limit
  },
  fileFilter,
});

router.post("/upload",auth,upload.single("file"),uploadDocument);
router.get("/getUserDocument",auth,getUserDocument);
router.get("/chat/:documentId",auth,getDocumentChatHistory);
router.delete("/:documentId",auth,deleteDocument);

module.exports = router;