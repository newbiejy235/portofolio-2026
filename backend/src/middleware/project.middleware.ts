import multer, { FileFilterCallback } from "multer";
import { Request } from "express";

// 1. Gunakan memoryStorage agar menghasilkan file.buffer untuk Cloudinary
const storage = multer.memoryStorage();

// 2. Filter hanya mengizinkan file gambar
const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
) => {
  const allowedMimes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Format file tidak didukung. Gunakan JPG, PNG, atau WEBP."));
  }
};

// 3. Inisialisasi instance multer dengan batas ukuran (misal: maks 5MB per file)
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

// 4. Siapkan konfigurasi fields khusus untuk route Project
export const uploadProjectFiles = upload.fields([
  { name: "logo", maxCount: 1 },
  { name: "cover", maxCount: 1 },
  { name: "images", maxCount: 10 }, // Maksimal 10 gambar gallery
]);
