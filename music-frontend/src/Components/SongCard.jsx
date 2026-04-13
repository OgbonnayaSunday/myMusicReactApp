// src/components/SongCard.jsx
export default function SongCard({
  track,
  playSong,
  addToPlaylist,
  removeFromPlaylist,
}) {
  return (
    <div
      onClick={playSong}
      style={card}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#282828")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "#181818")}
    >
      {/* Cover */}
      <img
        src={track.coverUrl || "https://via.placeholder.com/50"}
        alt="cover"
        style={cover}
      />

      {/* Info */}
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: "600" }}>{track.title}</div>
        <div style={{ color: "#b3b3b3", fontSize: "13px" }}>
          {track.artist}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "10px" }}>
        
        {/* ADD (only on Home) */}
        {addToPlaylist && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToPlaylist(track);
            }}
            style={btn}
          >
            ➕
          </button>
        )}

        {/* REMOVE (only on Playlist page) */}
        {removeFromPlaylist && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              removeFromPlaylist(track);
            }}
            style={btn}
          >
            ❌
          </button>
        )}

        {/* PLAY */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            playSong();
          }}
          style={btn}
        >
          ▶
        </button>
      </div>
    </div>
  );
}