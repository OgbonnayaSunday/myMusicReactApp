const multer = require("multer");
const upload = multer({ dest: "uploads/" });

app.post("/upload-music", upload.single("music"), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "video"
    });

    res.json({
      message: "Music uploaded successfully",
      url: result.secure_url
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});