import { useState } from "react";

function Upload() {

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  const handleUpload = async () => {

    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("music", file);
    formData.append("title", title);
    formData.append("artist", artist);
    formData.append("cover", cover); // 👈 THIS

    const res = await fetch("http://localhost:5000/upload-music", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token
      },
      body: formData
    });

    const data = await res.json();

    alert(data.message);
  };

  return (
    <div>

      <h2>Upload Music</h2>

      <input
        type="text"
        placeholder="Song title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Artist"
        onChange={(e) => setArtist(e.target.value)}
      />

      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setCover(e.target.files[0])}
      />

      <button onClick={handleUpload}>Upload</button>

    </div>
  );
}

export default Upload;