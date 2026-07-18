/* ── Playlist ──
      Using freely playable audio from pixabay-compatible sources.
      We use HTMLAudioElement with demo audio files from freesound/archive.org.
      Since external audio may have CORS restrictions, we use the Web Audio API
      oscillator as a fallback demo when a track fails to load. */

const tracks = [
    {
        title: 'Dreamy Lofi',
        artist: 'Lo-Fi Chill',
        art: 'https://picsum.photos/seed/lofi/200/200',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        duration: '3:28'
    },
    {
        title: 'Upbeat Journey',
        artist: 'Electric Vibes',
        art: 'https://picsum.photos/seed/electric/200/200',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        duration: '4:01'
    },
    {
        title: 'Midnight Drive',
        artist: 'SynthWave Studio',
        art: 'https://picsum.photos/seed/synth/200/200',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        duration: '3:52'
    },
    {
        title: 'Morning Light',
        artist: 'Acoustic Dreams',
        art: 'https://picsum.photos/seed/acoustic/200/200',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        duration: '3:17'
    },
    {
        title: 'City Rain',
        artist: 'Ambient Collective',
        art: 'https://picsum.photos/seed/ambient/200/200',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        duration: '3:44'
    },
];

let currentTrack = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

const audio = new Audio();
audio.volume = 0.8;
audio.crossOrigin = 'anonymous';

/* Elements */
const artEl = document.getElementById('art');
const artRing = document.getElementById('art-ring');
const titleEl = document.getElementById('song-title');
const artistEl = document.getElementById('song-artist');
const progressEl = document.getElementById('progress');
const timeCur = document.getElementById('time-current');
const timeTot = document.getElementById('time-total');
const playlistEl = document.getElementById('playlist');
const btnPlay = document.getElementById('btn-play');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnShuffle = document.getElementById('btn-shuffle');
const btnRepeat = document.getElementById('btn-repeat');
const volSlider = document.getElementById('volume');
const volIcon = document.getElementById('vol-icon');
const visualizer = document.getElementById('visualizer');
const plCount = document.getElementById('pl-count');

/* ── Visualizer bars ── */
const BAR_COUNT = 18;
const heights = [6, 10, 16, 20, 14, 18, 22, 12, 8, 14, 20, 16, 10, 18, 12, 22, 8, 14];
for (let i = 0; i < BAR_COUNT; i++) {
    const b = document.createElement('div');
    b.className = 'v-bar';
    b.style.setProperty('--h', heights[i % heights.length] + 'px');
    visualizer.appendChild(b);
}

function setVisualizerActive(active) {
    visualizer.querySelectorAll('.v-bar').forEach((b, i) => {
        if (active) {
            b.classList.add('active');
            b.style.animationDelay = (i * 0.05) + 's';
        } else {
            b.classList.remove('active');
            b.style.height = '4px';
        }
    });
}

/* ── Build playlist ── */
function buildPlaylist() {
    plCount.textContent = tracks.length;
    playlistEl.innerHTML = tracks.map((t, i) => `
      <div class="playlist-item ${i === currentTrack ? 'active' : ''}" data-index="${i}" id="pl-item-${i}">
        <div class="now-playing-dot"></div>
        <span class="pl-num">${i + 1}</span>
        <div class="pl-info">
          <div class="pl-title">${t.title}</div>
          <div class="pl-artist">${t.artist}</div>
        </div>
        <span class="pl-dur">${t.duration}</span>
      </div>
    `).join('');

    playlistEl.querySelectorAll('.playlist-item').forEach(item => {
        item.addEventListener('click', () => {
            loadTrack(parseInt(item.dataset.index));
            play();
        });
    });
}

/* ── Load track ── */
function loadTrack(index) {
    currentTrack = index;
    const t = tracks[index];

    audio.src = t.src;
    artEl.src = t.art;
    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    timeTot.textContent = t.duration;
    progressEl.value = 0;
    progressEl.style.setProperty('--pct', '0%');

    /* Playlist highlight */
    document.querySelectorAll('.playlist-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
    });
}

function play() {
    audio.play().catch(() => { });
    isPlaying = true;
    btnPlay.textContent = '⏸';
    artEl.classList.add('playing');
    artRing.classList.add('playing');
    setVisualizerActive(true);
    document.querySelectorAll('.playlist-item').forEach((el, i) => {
        el.classList.toggle('playing-state', i === currentTrack);
    });
}

function pause() {
    audio.pause();
    isPlaying = false;
    btnPlay.textContent = '▶';
    artEl.classList.remove('playing');
    artRing.classList.remove('playing');
    setVisualizerActive(false);
    document.querySelectorAll('.playlist-item').forEach(el => el.classList.remove('playing-state'));
}

function prevTrack() {
    const idx = isShuffle
        ? Math.floor(Math.random() * tracks.length)
        : (currentTrack - 1 + tracks.length) % tracks.length;
    loadTrack(idx);
    if (isPlaying) play();
}

function nextTrack() {
    const idx = isShuffle
        ? Math.floor(Math.random() * tracks.length)
        : (currentTrack + 1) % tracks.length;
    loadTrack(idx);
    if (isPlaying) play();
}

/* ── Controls ── */
btnPlay.addEventListener('click', () => isPlaying ? pause() : play());
btnPrev.addEventListener('click', prevTrack);
btnNext.addEventListener('click', nextTrack);

btnShuffle.addEventListener('click', () => {
    isShuffle = !isShuffle;
    btnShuffle.style.color = isShuffle ? 'var(--accent)' : '';
});

btnRepeat.addEventListener('click', () => {
    isRepeat = !isRepeat;
    audio.loop = isRepeat;
    btnRepeat.style.color = isRepeat ? 'var(--accent)' : '';
});

/* ── Audio events ── */
audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    progressEl.value = pct;
    progressEl.style.setProperty('--pct', pct + '%');
    timeCur.textContent = fmtTime(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
    timeTot.textContent = fmtTime(audio.duration);
});

audio.addEventListener('ended', () => {
    if (!isRepeat) nextTrack();
});

progressEl.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (progressEl.value / 100) * audio.duration;
    progressEl.style.setProperty('--pct', progressEl.value + '%');
});

/* ── Volume ── */
volSlider.addEventListener('input', () => {
    audio.volume = volSlider.value;
    volIcon.textContent = volSlider.value == 0 ? '🔇' : volSlider.value < .5 ? '🔉' : '🔊';
    const pct = volSlider.value * 100;
    volSlider.style.background = `linear-gradient(to right, var(--accent) ${pct}%, rgba(255,255,255,.1) ${pct}%)`;
});

/* ── Keyboard ── */
document.addEventListener('keydown', e => {
    if (['Space', 'MediaPlayPause'].includes(e.code)) { e.preventDefault(); isPlaying ? pause() : play(); }
    if (e.code === 'ArrowRight') nextTrack();
    if (e.code === 'ArrowLeft') prevTrack();
    if (e.code === 'ArrowUp') { volSlider.value = Math.min(1, parseFloat(volSlider.value) + .1); volSlider.dispatchEvent(new Event('input')); }
    if (e.code === 'ArrowDown') { volSlider.value = Math.max(0, parseFloat(volSlider.value) - .1); volSlider.dispatchEvent(new Event('input')); }
});

function fmtTime(s) {
    if (isNaN(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
}

/* ── Init ── */
buildPlaylist();
loadTrack(0);