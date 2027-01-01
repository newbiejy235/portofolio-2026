import express from "express";
import badges from "./router/badges.routes";
import audio from "./router/audio.routes";
import image from "./router/image.routes";
import project from "./router/project.routes";
import gallery from "./router/gallery.routes";
import galleryCarousel from "./router/galleryCarousel.routes";
import test from "./test/cloudinary.test";
import cors from "cors";
import githubRoutes from "./router/github.route";
const PORT = 8000;
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "https://adif-portofolio.devrpl.site", 
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "welcome to my endpoint",
  });
});

// app.post("/test", test); //untuk keperluan testing
app.use("/api/github", githubRoutes);
app.use("/badges", badges);
app.use("/audio", audio);
app.use("/images", image);
app.use("/project", project);
app.use("/gallery", gallery);
app.use("/caraousel", galleryCarousel);

app.listen(PORT, () => {
  console.log(`listen on http://localhost:${PORT}`);
});
