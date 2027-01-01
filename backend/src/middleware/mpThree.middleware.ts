import multer from "multer";

const storage = multer.memoryStorage();

export const uploadMpThree = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
  fileFilter(_req, file, callback) {
    if (file.mimetype.startsWith("audio/")) {
      callback(null, true);
    } else {
      callback(new Error("Hanya file audio yang di izinkan!"));
    }
  },
}).single("audio");
