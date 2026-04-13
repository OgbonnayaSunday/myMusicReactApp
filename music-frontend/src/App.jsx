import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Playlists from "./pages/Playlist";
import Login from "./pages/Login";
import Upload from "./pages/UploadMusic";
import { useRef, useState } from "react";

function App() {
  const [tracks, setTracks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  // ✅ PLAY SONG
  const playSong = (index) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  const currentTrack = tracks[currentIndex];

  // ✅ PLAY / PAUSE
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  // ✅ NEXT SONG
  const nextSong = () => {
    if (currentIndex === null) return;
    if (currentIndex < tracks.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsPlaying(true);
    }
  };

  // ✅ PREVIOUS SONG
  const prevSong = () => {
    if (currentIndex === null) return;
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsPlaying(true);
    }
  };

  return (
    <div style={{ background: "#121212", minHeight: "100vh", color: "white", paddingBottom: "100px" }}>
      
      {/* NAV */}
      <nav style={{ padding: "10px", borderBottom: "1px solid #333" }}>
        <Link to="/" style={link}>Home</Link>
        <Link to="/playlists" style={link}>Playlists</Link>
        <Link to="/upload" style={link}>Upload</Link>
        <Link to="/login" style={link}>Login</Link>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route 
          path="/" 
          element={
            <Home 
              setCurrentIndex={playSong}
              setTracks={setTracks}
            />
          } 
        />

        <Route 
          path="/playlists" 
          element={
            <Playlists 
              setCurrentIndex={playSong}
              setTracks={setTracks}
            />
          } 
        />

        <Route path="/upload" element={<Upload />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      {/* GLOBAL PLAYER */}
      {currentTrack && (
        <div style={playerStyle}>
          
          {/* LEFT */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <img
              src={currentTrack.coverUrl || "https://via.placeholder.com/50"}
              style={{ width: "50px", marginRight: "10px" }}
            />
            <div>
              <div>{currentTrack.title}</div>
              <div style={{ fontSize: "12px", color: "#b3b3b3" }}>
                {currentTrack.artist}
              </div>
            </div>
          </div>

          {/* CONTROLS */}
          <div style={{ display: "flex", gap: "15px" }}>
            
            <button onClick={prevSong} style={btn}>
              ⏮
            </button>

            <button onClick={togglePlay} style={btn}>
              {isPlaying ? "⏸" : "▶"}
            </button>

            <button onClick={nextSong} style={btn}>
              ⏭
            </button>

          </div>

          {/* AUDIO */}
          <audio
            ref={audioRef}
            src={currentTrack.fileUrl}
            autoPlay
          />
        </div>
      )}
    </div>
  );
}

const link = {
  marginRight: "15px",
  color: "#1db954",
  textDecoration: "none",
};

const playerStyle = {
  position: "fixed",
  bottom: 0,
  left: 0,
  right: 0,
  height: "80px",
  background: "#181818",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  borderTop: "1px solid #333",
};

const btn = {
  background: "none",
  border: "none",
  color: "#fff",
  fontSize: "20px",
  cursor: "pointer",
};

export default App;