import { useState, useEffect } from "react";
import SongCard from "../components/SongCard";

export default function Playlists({ setCurrentIndex, setTracks }) {
  const [playlists, setPlaylists] = useState({});
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("playlists")) || {};
    setPlaylists(data);
  }, []);

  // ✅ REMOVE SONG
  const removeFromPlaylist = (trackToRemove) => {
    const updated = { ...playlists };

    updated[selected] = updated[selected].filter(
      (track) => track._id !== trackToRemove._id
    );

    localStorage.setItem("playlists", JSON.stringify(updated));
    setPlaylists(updated);
  };

  // ✅ WHEN USER OPENS A PLAYLIST → SET IT AS GLOBAL TRACKS
  const openPlaylist = (name) => {
    setSelected(name);

    const playlistTracks = playlists[name];

    // 🔥 THIS IS THE MAGIC LINE
    if (setTracks) {
      setTracks(playlistTracks);
    }
  };

  return (
    <div style={page}>
      <h2 style={title}>Your Playlists</h2>

      {/* PLAYLIST GRID */}
      {!selected && (
        <div style={grid}>
          {Object.keys(playlists).length === 0 && (
            <p style={{ color: "#aaa" }}>No playlists yet</p>
          )}

          {Object.keys(playlists).map((name) => (
            <div
              key={name}
              style={playlistCard}
              onClick={() => openPlaylist(name)} // ✅ USE THIS
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#282828")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#181818")
              }
            >
              <div style={playlistIcon}>🎵</div>
              <h4>{name}</h4>
              <p style={{ color: "#b3b3b3", fontSize: "13px" }}>
                {playlists[name].length} songs
              </p>
            </div>
          ))}
        </div>
      )}

      {/* PLAYLIST SONGS */}
      {selected && (
        <div>
          <button style={backBtn} onClick={() => setSelected(null)}>
            ⬅ Back
          </button>

          <h2 style={title}>{selected}</h2>

          {playlists[selected].map((track, index) => (
            <SongCard
              key={index}
              track={track}
              playSong={() => setCurrentIndex(index)} // ✅ INDEX BASED
              removeFromPlaylist={removeFromPlaylist}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* STYLES */

const page = {
  padding: "20px 30px",
};

const title = {
  fontSize: "22px",
  marginBottom: "20px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
  gap: "15px",
};

const playlistCard = {
  padding: "20px",
  borderRadius: "10px",
  background: "#181818",
  cursor: "pointer",
  transition: "0.2s",
};

const playlistIcon = {
  fontSize: "30px",
  marginBottom: "10px",
};

const backBtn = {
  marginBottom: "15px",
  padding: "8px 15px",
  borderRadius: "20px",
  border: "none",
  background: "#1db954",
  color: "#fff",
  cursor: "pointer",
};