const pitchtext = document.getElementById('pitchvalue')
const pitchslider = document.getElementById('pitchslider')
const notes = ['C', 'C#/Db', 'D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A', 'A#/Bb', 'B']

userpitch = 440;

pitchslider.addEventListener('input', (event) => {
    midinote = Math.round(69 + 12 * Math.log2(event.target.value / 440))
    note = notes[midinote % 12];
    octave = Math.floor(midinote / 12) - 1
    pitchtext.textContent = `${event.target.value} Hz (${note}${octave})`
    playsfx.playbackRate = event.target.value / 440;
    userpitch = event.target.value;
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
destinationpitch = 440;
document.addEventListener('DOMContentLoaded', () => {
    destinationpitch = Math.floor(((Math.random() * (1760 - 55 + 1)) + 55))
    listensfx.playbackRate = destinationpitch / 440
    console.log(destinationpitch)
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
    listensfx.playbackRate = destinationpitch / 440
})

lsquarebutton.addEventListener('mousedown', () => {
    listentone = 'square'
    listensfx.src = (`/audio/${listentone}.wav`)
    listensfx.volume = 0.2;
    lsquarebutton.style.backgroundColor = 'green'
    lsinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsawbutton.style.backgroundColor = 'rgb(21, 85, 45)'
    ltrianglebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    listensfx.playbackRate = destinationpitch / 440
})

lsawbutton.addEventListener('mousedown', () => {
    listentone = 'saw'
    listensfx.src = (`/audio/${listentone}.wav`)
    listensfx.volume = 0.2;
    lsawbutton.style.backgroundColor = 'green'
    lsinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsquarebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    ltrianglebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    listensfx.playbackRate = destinationpitch / 440
})

ltrianglebutton.addEventListener('mousedown', () => {
    listentone = 'triangle'
    listensfx.src = (`/audio/${listentone}.wav`)
    listensfx.volume = 0.5;
    ltrianglebutton.style.backgroundColor = 'green'
    lsquarebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsawbutton.style.backgroundColor = 'rgb(21, 85, 45)'
    lsinebutton.style.backgroundColor = 'rgb(21, 85, 45)'
    listensfx.playbackRate = destinationpitch / 440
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

const listenbutton = document.getElementById('listenagain')
const newpitchbutton = document.getElementById('newpitch')
const checkanswerbutton = document.getElementById('checkanswer')
const answertext = document.getElementById('answertext')

newpitchbutton.addEventListener('mousedown', () => {
    destinationpitch = Math.floor(((Math.random() * (1760 - 55 + 1)) + 55))
    listensfx.playbackRate = destinationpitch / 440
    console.log(destinationpitch)
})

listenbutton.addEventListener('mousedown', () => {
    listensfx.loop = false;
    listensfx.play();
})

checkanswerbutton.addEventListener('mousedown', () => {
    displayedpitch = 0;
    displaypitchtext();
})

function displaypitchtext() {
    displayedpitch += destinationpitch / 50
    if(displayedpitch > destinationpitch) {
        displayedpitch = destinationpitch
        answertext.textContent = `${Math.round(displayedpitch)} Hz`
        setTimeout(() => {
            comparescores();
        }, 1500)
        return;
    }
    answertext.textContent = `${Math.round(displayedpitch)} Hz`
    setTimeout(() => {
        displaypitchtext();
    }, 10)
}

function comparescores() {
    //proximity = destinationpitch - userpitch;
    proximity = Math.abs(1200 * Math.log2(destinationpitch / userpitch))
    if(proximity == 0) {
        answertext.textContent = "Perfect!"
    } else if(Math.abs(proximity) <= 5) {
        answertext.textContent = "In tune!"
    } else if(Math.abs(proximity) <= 20) {
        answertext.textContent = "Close!"
    } else if(Math.abs(proximity) <= 50) {
        answertext.textContent = "Ouchie."
    } else if(Math.abs(proximity > 50)) {
        answertext.textContent = "Wrong note!"
    }
    setTimeout(() => {
        destinationpitch = Math.floor(((Math.random() * (1760 - 55 + 1)) + 55))
        listensfx.playbackRate = destinationpitch / 440
        console.log(destinationpitch)
        listensfx.loop = false;
        listensfx.play();
        answertext.textContent = ""
    }, 2000)
}