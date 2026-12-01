/* =========================================================
   config.js
   ========================================================= */
window.PLAYER_CONFIG = {

  /* player colapsed position "left" ou "right" */
  corner: "right",

  /* custom font file GitHub (.woff2, .woff, .ttf ou .otf): */
  /*   ./main/fonts/MinhaFonte.woff2 */
  font: {
    family: "GoogleSans",
    url: "https://raw.githubusercontent.com/zummarcello/zummarcello.github.io/main/fonts/google-sans.ttf"
  },

  /* music.
     src    → audio file or link
     cover  → album cover (opcional)
     hue    → reserve hex color if album cover color can't be extracted 0–360
     hq     → show HQ draw icon */
  tracks: [
    {
      src:    "music/cross-the-line.mp3",
      title:  "cross the line",
      artist: "pryme!",
      album:  "",
      year:   "",
      genre:  "",
      cover:  "covers/cross-the-line.jpg",
      hue:    265,
      hq:     true
    }
    /* ,{
      src: "music/outra.mp3", title: "outra faixa", artist: "artista",
      album: "álbum", year: "2026", genre: "gênero", cover: "covers/outra.jpg"
    } */
  ]
};
