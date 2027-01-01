import cloudinary from "../config/cloudinary";

export const mpThreeUploader = (
  fileBuffer: Buffer,
): Promise<{ secure_url: string; public_id: string }> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "portofolio-2026/mp_three",
        resource_type: "video",
      },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve({
          secure_url: result.secure_url,
          public_id: result.public_id,
        });
      },
    );
    uploadStream.end(fileBuffer);
  });
};

export const imageUploader = (
  fileBuffer: Buffer,
): Promise<{ secure_url: string; public_id: string }> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "portofolio-2026/about",
        resource_type: "image",
      },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve({
          secure_url: result.secure_url,
          public_id: result.public_id,
        });
      },
    );
    uploadStream.end(fileBuffer);
  });
};

export const galleryImageUploader = (
  fileBuffer: Buffer,
): Promise<{ secure_url: string; public_id: string }> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "portofolio-2026/gallery/image",
        resource_type: "image",
      },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve({
          secure_url: result.secure_url,
          public_id: result.public_id,
        });
      },
    );
    uploadStream.end(fileBuffer);
  });
};

export const galleryVideoUploader = (
  fileBuffer: Buffer,
): Promise<{ secure_url: string; public_id: string }> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "portofolio-2026/gallery/video",
        resource_type: "video",
      },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve({
          secure_url: result.secure_url,
          public_id: result.public_id,
        });
      },
    );
    uploadStream.end(fileBuffer);
  });
};

export async function projectUploader(fileBuffer: Buffer[]) {
  const uploadPromises = fileBuffer.map((file) => {
    return new Promise<string>((resolve, reject) => {
      // Upload buffer dari memoryStorage Multer ke Cloudinary
      const stream = cloudinary.uploader.upload_stream(
        { folder: "portofolio-2026/project",
          resource_type : "image"
         },
        (error, result) => {
          if (error || !result) return reject(error);

          // Kembalikan bentuk objek sesuai schema
          resolve(result.secure_url);
        },
      );
      stream.end(file);
    });
  });

  // Hasilnya langsung berupa array: [{ url: '...', publicId: '...' }, ...]
  return await Promise.all(uploadPromises);
}

export const deleteUploader = (public_id: string) => {
  cloudinary.uploader
    .destroy(public_id, {
      invalidate: true,
      resource_type: "image",
    })
    .then((result) => console.log(result));
};

export const deleteUploaderAudio = (public_id: string) => {
  cloudinary.uploader
    .destroy(public_id, {
      resource_type: "video",
      invalidate: true,
    })
    .then((result) => console.log(result));
};
