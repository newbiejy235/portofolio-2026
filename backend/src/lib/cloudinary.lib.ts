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
