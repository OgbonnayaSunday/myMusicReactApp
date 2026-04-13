export default function Player({
  currentTrack,
  isPlaying,
  togglePlay,
  nextSong,
  prevSong
}) {
  if (!currentTrack) return null;

  return (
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
        <button onClick={prevSong}>⏮</button>
        <button onClick={togglePlay}>
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button onClick={nextSong}>⏭</button>
      </div>
    </div>
  );
}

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
};