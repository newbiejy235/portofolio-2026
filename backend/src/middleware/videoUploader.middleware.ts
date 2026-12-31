import multer from "multer";

const storage = multer.memoryStorage();

export const uploadVideo = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100 MB
  },
  fileFilter(_req, file, callback) {
    if (file.mimetype === "video/mp4") {
      callback(null, true);
    } else {
      callback(new Error("Hanya file video MP4 yang diizinkan!"));
    }
  },
}).single("video");
