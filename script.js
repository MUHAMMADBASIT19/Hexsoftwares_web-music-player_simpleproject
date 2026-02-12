const songs = [
    { title: "Lost in Space", artist: "Synthwave Pro", art: "https://picsum.photos/id/123/400/400", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { title: "Urban Jungle", artist: "Lofi Beats", art: "https://picsum.photos/id/124/400/400", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { title: "Sunset Drive", artist: "Electronic Dreams", art: "https://picsum.photos/id/125/400/400", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { title: "Midnight City", artist: "Retro Wave", art: "https://picsum.photos/id/126/400/400", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    { title: "Ocean Breeze", artist: "Acoustic Soul", art: "https://picsum.photos/id/127/400/400", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" }
];

let songIndex = 0;
const audio = document.getElementById('audio-element');
const playBtn = document.getElementById('play-pause');
const playIcon = document.getElementById('play-icon');
const progress = document.getElementById('progress-bar');
const volSlider = document.getElementById('volume-slider');

function loadSong(index) {
    const song = songs[index];
    document.getElementById('current-title').innerText = song.title;
    document.getElementById('current-artist').innerText = song.artist;
    document.getElementById('current-art').src = song.art;
    audio.src = song.src;
    renderPlaylist();
}

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playIcon.setAttribute('data-lucide', 'pause');
    } else {
        audio.pause();
        playIcon.setAttribute('data-lucide', 'play');
    }
    lucide.createIcons();
});

// VOLUME FIX
volSlider.addEventListener('input', () => {
    audio.volume = volSlider.value;
});

// REPLAY FIX
document.getElementById('replay').addEventListener('click', () => {
    audio.currentTime = 0;
    audio.play();
});

// FULLSCREEN FIX
document.getElementById('fullscreen-btn').addEventListener('click', () => {
    const container = document.getElementById('main-player');
    if (!document.fullscreenElement) container.requestFullscreen();
    else document.exitFullscreen();
});

// PROGRESS SYNC
audio.addEventListener('timeupdate', () => {
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
    document.getElementById('current-time').innerText = formatTime(audio.currentTime);
    if(audio.duration) document.getElementById('duration').innerText = formatTime(audio.duration);
});

progress.addEventListener('input', () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

function formatTime(s) {
    let m = Math.floor(s / 60);
    let sec = Math.floor(s % 60);
    return `${m}:${sec < 10 ? '0' + sec : sec}`;
}

document.getElementById('next').onclick = () => { songIndex = (songIndex + 1) % songs.length; loadSong(songIndex); audio.play(); };
document.getElementById('prev').onclick = () => { songIndex = (songIndex - 1 + songs.length) % songs.length; loadSong(songIndex); audio.play(); };

function renderPlaylist() {
    const p = document.getElementById('playlist');
    p.innerHTML = songs.map((s, i) => `
        <div class="track-item ${i === songIndex ? 'active' : ''}" onclick="selectTrack(${i})">
            <img src="${s.art}">
            <div><strong>${s.title}</strong><br><small>${s.artist}</small></div>
        </div>
    `).join('');
}

window.selectTrack = (i) => { songIndex = i; loadSong(i); audio.play(); };

loadSong(songIndex);