import { useState } from "react";
import axios from "axios";

export default function UploadMusic() {
  const [music, setMusic] = useState(null);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [loading, setLoading] = useState(false);

  const upload = async (e) => {
    e.preventDefault();

    if (!music || !title || !artist) {
      return alert("Please fill all fields");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("music", music);
      formData.append("title", title);
      formData.append("artist", artist);

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/upload-music",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Upload successful 🎉");

      // reset form
      setMusic(null);
      setTitle("");
      setArtist("");

    } catch (err) {
      alert("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      <form style={card} onSubmit={upload}>
        <h2 style={{ textAlign: "center" }}>Upload Music</h2>

        <input
          placeholder="Song title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={input}
        />

        <input
          placeholder="Artist name"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          style={input}
        />

        {/* FILE INPUT */}
        <label style={fileBox}>
          {music ? music.name : "Click to select music file"}
          <input
            type="file"
            hidden
            onChange={(e) => setMusic(e.target.files[0])}
          />
        </label>

        <button
          type="submit"
          style={btn}
          disabled={loading}
          onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
          onMouseLeave={(e) => (e.target.style.opacity = "1")}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>
    </div>
  );
}

/* STYLES */

const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "80vh",
};

const card = {
  width: "350px",
  padding: "25px",
  borderRadius: "12px",
  background: "#181818",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  boxShadow: "0 0 20px rgba(0,0,0,0.5)",
};

const input = {
  padding: "12px",
  borderRadius: "6px",
  border: "none",
  background: "#282828",
  color: "#fff",
  outline: "none",
};

const fileBox = {
  padding: "15px",
  borderRadius: "8px",
  background: "#282828",
  textAlign: "center",
  cursor: "pointer",
  color: "#b3b3b3",
};

const btn = {
  padding: "12px",
  background: "#1db954",
  border: "none",
  borderRadius: "25px",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
};
