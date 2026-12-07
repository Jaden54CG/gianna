// SONG OF THE DAY
// The Playlist tab shows one song a day, picked from this list. The pick rotates through every
// song before repeating, and it is the same for everyone on a given day.
//
// ADD SONGS: paste a line like the one below into SONGS. Easiest way: open write.html, paste the
// Spotify song links, copy the snippet, and paste it here. Only "id" is required. If you leave out
// title, artist or cover, the page tries to fill them in from Spotify.
//
// CHOOSE A DAY: add a line to SONG_PINS to force a specific song on a specific date.

window.SONGS = [
  {
    id: "5wGsHz4u8LopZlpwIZO60q",
    title: "Confess Your Love",
    artist: "Jiandro, ola.wav",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023505d49ae36637336e3d597c"
  },
];

window.SONG_PINS = {
  "2026-12-07": "5wGsHz4u8LopZlpwIZO60q",
};
