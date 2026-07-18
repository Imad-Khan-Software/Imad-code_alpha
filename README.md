# 🎵 Music Player — CodeAlpha Frontend Task 4

A sleek music player built with HTML, CSS, and JavaScript. Features a clickable playlist, animated album art, progress bar, volume control, shuffle, repeat, and full keyboard support.

---

## 🔴 Live Preview

Open `task4-music-player.html` directly in your browser — no setup needed.

> **Note:** The player streams audio from SoundHelix (free demo tracks). Make sure you're connected to the internet for the music to play.

---

## ✨ Features

- **Playlist** — 5 tracks listed below the player, click any to switch instantly
- **Play / Pause / Next / Previous** — Full playback controls
- **Progress Bar** — Click or drag to jump to any point in the song
- **Volume Control** — Slider with mute/low/high icon that updates automatically
- **Shuffle Mode** — Plays tracks in random order when enabled
- **Repeat Mode** — Loops the current track when enabled
- **Autoplay** — Automatically moves to the next track when a song ends
- **Animated Album Art** — Spinning gradient ring while a track is playing
- **Visualizer Bars** — Animated bars that pulse in sync with playback state
- **Now Playing Indicator** — Glowing dot shows which track is active in the playlist
- **Keyboard Shortcuts** — Control everything without touching the mouse
- **Fully Responsive** — Works on mobile, tablet, and desktop

---

## 🗂️ File Structure

```
task4-music-player.html    ← Everything is in this single file
```

---

## 🚀 How to Use

**Step 1** — Download `task4-music-player.html`

**Step 2** — Double-click to open in your browser

**Step 3** — Click the ▶ play button or any track in the playlist to start

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `→` Arrow Right | Next track |
| `←` Arrow Left | Previous track |
| `↑` Arrow Up | Volume up |
| `↓` Arrow Down | Volume down |

---

## 🎵 How to Add Your Own Songs

Open the file in a text editor and find the `tracks` array (around line 195):

```javascript
const tracks = [
  {
    title: 'Your Song Title',
    artist: 'Artist Name',
    art: 'https://link-to-album-cover.jpg',   // any image URL
    src: 'https://link-to-audio-file.mp3',    // direct .mp3 link
    duration: '3:30'                           // displayed duration
  },
  // add more tracks here...
];
```

You can also use a **local file path** for the `src` if the audio is on your computer:
```javascript
src: 'songs/my-song.mp3'
```

---

## 🛠️ Built With

| Technology | Purpose |
|-----------|---------|
| HTML5 | Page structure and audio element |
| CSS3 | Styling, animations, visualizer bars |
| JavaScript (Vanilla) | Playback logic, events, keyboard controls |
| HTML `<audio>` API | Audio loading, playback, time tracking |
| Google Fonts | DM Sans |
| SoundHelix | Free demo MP3 tracks for preview |

---

## 🧠 How It Works

```
User clicks Play
  → audio.play() is called
  → Album art ring starts spinning
  → Visualizer bars animate
  → Progress bar updates every second via timeupdate event
  → When song ends → next track loads automatically
```

The `<audio>` element handles all the actual audio playback. JavaScript just controls it and updates the UI to match.

---

## 👨‍💻 Author

**Imad Khan**
- GitHub: [@Imad-Khan-Software](https://github.com/Imad-Khan-Software)
- Email: imadk2709@gmail.com
- Platform: CodeAlpha Frontend Internship

---

## 📄 License

This project was built as part of the **CodeAlpha Frontend Development Internship**.
Free to use for educational purposes.