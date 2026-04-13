const mongoose = require("mongoose");

const TrackSchema = new mongoose.Schema({
  title: String,
  artist: String,
  fileUrl: String
}, { timestamps: true });

module.exports = mongoose.model("Track", TrackSchema);