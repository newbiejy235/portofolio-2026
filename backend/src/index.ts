import express from "express";
import badges from "./router/badges.routes";
import audio from "./router/audio.routes";
import image from "./router/image.routes";
const PORT = 8000;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "welcome to my endpoint",
  });
});

app.use("/badges", badges);
app.use("/audio", audio);
app.use("/images", image);

app.listen(PORT, () => {
  console.log(`listen on http://localhost:${PORT}`);
});
