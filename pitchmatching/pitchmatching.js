const pitchtext = document.getElementById('pitchvalue')
const pitchslider = document.getElementById('pitchslider')
const notes = ['C', 'C#/Db', 'D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A', 'A#/Bb', 'B']

pitchslider.addEventListener('input', (event) => {
    midinote = Math.round(69 + 12 * Math.log2(event.target.value / 440))
    note = notes[midinote % 12];
    octave = Math.floor(midinote / 12) - 1
    pitchtext.textContent = `${event.target.value} Hz (${note}${octave})`
    playsfx.playbackRate = event.target.value / 440;
    playsfx.loop = true;
    playsfx.play();
})

pitchslider.addEventListener('mousedown', () => {
    playsfx.loop = true;
    playsfx.playbackRate = pitchslider.value / 440;
    playsfx.play();
})
pitchslider.addEventListener('mouseup', () => {
    playsfx.loop = false;
})


listensfx = new Audio('/audio/sine.wav')
listensfx.preservesPitch = false;
listensfx.loop = true;
playsfx = new Audio('/audio/sine.wav')
playsfx.preservesPitch = false;
playsfx.loop = true;
listentone = 'sine'
playtone = 'sine'
listentoneplaying = false;

const listener = document.getElementById("listener")

listener.addEventListener('mousedown', () => {
    listentoneplaying = !listentoneplaying;
    if(listentoneplaying) {
        listensfx.currentTime = 0;
        listensfx.play();
        listener.src = '/images/goldmole.png'

    } else {
        listener.src = '/images/mole.png'
        listensfx.pause();
        listensfx.currentTime = 0;
    }
})

const lsinebutton = document.getElementById('lsinebutton')
const lsquarebutton = document.getElementById('lsquarebutton')
const lsawbutton = document.getElementById('lsawbutton')
const ltrianglebutton = document.getElementById('ltrianglebutton')
const psinebutton = document.getElementById('psinebutton')
const psquarebutton = document.getElementById('psquarebutton')
const psawbutton = document.getElementById('psawbutton')
const ptrianglebutton = document.getElementById('ptrianglebutton')

lsinebutton.addEventListener('mousedown', () => {
    listentone = 'sine'
    listensfx = new Audio(`/audio/${listentone}.wav`)
    listensfx.volume = 0.7;
    lsinebutton.style.backgroundColor = 'green'
    lsquarebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsawbutton.style.backgroundColor = 'rgb(21, 85, 45)'
    ltrianglebutton.style.backgroundColor = 'rgb(21, 85, 45)'
})

lsquarebutton.addEventListener('mousedown', () => {
    listentone = 'square'
    listensfx.src = (`/audio/${listentone}.wav`)
    listensfx.volume = 0.2;
    lsquarebutton.style.backgroundColor = 'green'
    lsinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsawbutton.style.backgroundColor = 'rgb(21, 85, 45)'
    ltrianglebutton.style.backgroundColor = 'rgb(21, 85, 45)'
})

lsawbutton.addEventListener('mousedown', () => {
    listentone = 'saw'
    listensfx.src = (`/audio/${listentone}.wav`)
    listensfx.volume = 0.2;
    lsawbutton.style.backgroundColor = 'green'
    lsinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsquarebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    ltrianglebutton.style.backgroundColor = 'rgb(21, 85, 45)'
})

ltrianglebutton.addEventListener('mousedown', () => {
    listentone = 'triangle'
    listensfx.src = (`/audio/${listentone}.wav`)
    listensfx.volume = 0.5;
    ltrianglebutton.style.backgroundColor = 'green'
    lsquarebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsawbutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
})

psinebutton.addEventListener('mousedown', () => {
    playtone = 'sine'
    playsfx.src = (`/audio/${playtone}.wav`)
    playsfx.volume = 0.6;
    psinebutton.style.backgroundColor = 'green'
    psquarebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    psawbutton.style.backgroundColor = 'rgb(21, 85, 45)'
    ptrianglebutton.style.backgroundColor = 'rgb(21, 85, 45)'
})

psquarebutton.addEventListener('mousedown', () => {
    playtone = 'square'
    playsfx.src = (`/audio/${playtone}.wav`)
    playsfx.volume = 0.25;
    psquarebutton.style.backgroundColor = 'green'
    psinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    psawbutton.style.backgroundColor = 'rgb(21, 85, 45)'
    ptrianglebutton.style.backgroundColor = 'rgb(21, 85, 45)'
})

psawbutton.addEventListener('mousedown', () => {
    playtone = 'saw'
    playsfx.src = (`/audio/${playtone}.wav`)
    playsfx.volume = 0.25;
    psawbutton.style.backgroundColor = 'green'
    psinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    psquarebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    ptrianglebutton.style.backgroundColor = 'rgb(21, 85, 45)'
})

ptrianglebutton.addEventListener('mousedown', () => {
    playtone = 'triangle'
    playsfx.src = (`/audio/${playtone}.wav`)
    playsfx.volume = 0.6;
    ptrianglebutton.style.backgroundColor = 'green'
    psquarebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    psawbutton.style.backgroundColor = 'rgb(21, 85, 45)'
    psinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
})