import { eq } from "drizzle-orm";
import { db } from "../config/db";
import { project } from "../config/schema";
import { Request, Response } from "express";
import { projectUploader, imageUploader } from "../lib/cloudinary.lib";

export class ProjectManagement {
  addProject = async (req: Request, res: Response) => {
    try {
      const { title, description, categories, preview, githubUrl, webUrl } =
        req.body;

      // 1. Cek duplikasi title
      const [isExist] = await db
        .select()
        .from(project)
        .where(eq(project.title, title))
        .limit(1);

      if (isExist) {
        return res.status(409).json({
          success: false,
          message: "Data is already exist",
        });
      }

      // 2. Ambil semua file dari upload.fields()
      const files = req.files as {
        [fieldname: string]: Express.Multer.File[];
      };

      const logoFile = files?.["logo"]?.[0];
      const coverFile = files?.["cover"]?.[0];
      const galleryFiles = files?.["images"];

      // 3. Validasi keberadaan masing-masing file
      if (!logoFile) {
        return res.status(400).json({
          success: false,
          message: "Logo cant be blank",
        });
      }

      if (!coverFile) {
        return res.status(400).json({
          success: false,
          message: "Cover cant be blank",
        });
      }

      if (!galleryFiles || galleryFiles.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Field images column cant be blank",
        });
      }

      // 4. Upload logo, cover, dan gallery images ke Cloudinary
      const [logoUpload, coverUpload, uploadedImages] = await Promise.all([
        imageUploader(logoFile.buffer),
        imageUploader(coverFile.buffer),
        projectUploader(galleryFiles.map((file) => file.buffer)),
      ]);

      // 5. Parsing array categories & preview dari form-data
      const parsedCategories = Array.isArray(categories)
        ? categories
        : typeof categories === "string" && categories.trim() !== ""
          ? [categories]
          : [];

      const parsedPreview = Array.isArray(preview)
        ? preview
        : typeof preview === "string" && preview.trim() !== ""
          ? [preview]
          : [];

      // 6. Simpan ke database Neon
      const [newProject] = await db
        .insert(project)
        .values({
          title,
          logo: logoUpload.secure_url,
          cover: coverUpload.secure_url,
          description,
          images: uploadedImages,
          categories: parsedCategories,
          preview: parsedPreview,
          githubUrl: githubUrl,
          webUrl: webUrl,
        })
        .returning();

      return res.status(201).json({
        success: true,
        message: "Project successfully added",
        data: newProject,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };

  getProject = async (req: Request, res: Response) => {
    try {
      const result = await db
        .select()
        .from(project)
        .where(eq(project.status, "active"));

      if (result.length == 0) {
        return res.status(404).json({
          success: false,
          messsage: "no data found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "successfully get data",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  };
}

export default new ProjectManagement();
