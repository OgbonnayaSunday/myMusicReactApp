import { useEffect, useState } from "react";
import axios from "axios";
import SongCard from "../components/SongCard";

export default function Home({ setCurrentIndex, setTracks }) {
  const [tracks, setTracksLocal] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTracks();
  }, []);

  const fetchTracks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tracks");
      setTracksLocal(res.data);

      // send tracks to global player
      if (setTracks) {
        setTracks(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ ADD TO PLAYLIST
  const addToPlaylist = (track) => {
    const name = prompt("Enter playlist name:");
    if (!name) return;

    const existing = JSON.parse(localStorage.getItem("playlists")) || {};

    if (!existing[name]) existing[name] = [];

    // prevent duplicates
    if (!existing[name].some((t) => t._id === track._id)) {
      existing[name].push(track);
    }

    localStorage.setItem("playlists", JSON.stringify(existing));
    alert("Added to playlist!");
  };

  // ✅ SEARCH FILTER
  const filteredTracks = tracks.filter(
    (track) =>
      track.title.toLowerCase().includes(search.toLowerCase()) ||
      track.artist.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={page}>
      {/* HEADER */}
      <div style={header}>
        <h2 style={title}>🎧 Music Library</h2>

        <input
          type="text"
          placeholder="Search songs or artists..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchInput}
        />
      </div>

      {/* SONG LIST */}
      <div style={list}>
        {filteredTracks.length === 0 && (
          <p style={{ color: "#aaa" }}>No songs found</p>
        )}

        {filteredTracks.map((track, index) => (
          <SongCard
            key={track._id}
            track={track}
            playSong={() => setCurrentIndex(index)}
            addToPlaylist={addToPlaylist}
          />
        ))}
      </div>
    </div>
  );
}

/* STYLES */

const page = {
  padding: "20px 30px",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
  gap: "15px",
};

const title = {
  fontSize: "22px",
};

const searchInput = {
  padding: "10px 15px",
  borderRadius: "20px",
  border: "none",
  outline: "none",
  width: "250px",
  background: "#181818",
  color: "#fff",
};

const list = {
  display: "flex",
  flexDirection: "column",
};