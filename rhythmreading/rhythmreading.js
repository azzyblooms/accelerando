const keepbeatbutton = document.getElementById('keepbeat')
const listeningbutton = document.getElementById('listening')
const sightreadingbutton = document.getElementById('sightreading')
const repeatbutton = document.getElementById('repeatbutton')
const optionsbox = document.getElementById('optionsbox')
const returnbutton = document.getElementById('return')
const keepbeatwrap = document.getElementById('keepbeatwrap')
const keepbeatcontinuebutton = document.getElementById('textbutton')
gamemode = null;
keepbeattext = 0;



returnbutton.addEventListener('mousedown', () => {
    gamemode = null;
    optionsbox.style.display = 'flex'
    keepbeatwrap.style.display = 'none'
    listenwrap.style.display = 'none'
    iskeepingbeats = false;
})
repeatbutton.addEventListener('mousedown', () => {
    gamemode = 1;
    optionsbox.style.display = 'none'
})
listeningbutton.addEventListener('mousedown', () => {
    gamemode = 2;
    optionsbox.style.display = 'none'
    listenwrap.style.display = 'inline'
})
sightreadingbutton.addEventListener('mousedown', () => {
    gamemode = 3;
    optionsbox.style.display = 'none'
})
keepbeatbutton.addEventListener('mousedown', () => {
    gamemode = 4;
    optionsbox.style.display = 'none'
    startkeepbeat();
})

function startkeepbeat() {
    keepbeatwrap.style.display = 'inline'
}

keepbeatcontinuebutton.addEventListener('mousedown', () => {
    keepbeattext++;
    if(keepbeattext == 1) {
        kbstartcountin();
    }
})

const countclick = new Audio('/audio/rhythms/countinclick.mp3')
const beattext = document.getElementById('beattext')
const playclick = new Audio('/audio/rhythms/1.mp3')


function kbstartcountin() {
    countclick.cloneNode(true).play();
    beattext.textContent = '1!'
    setTimeout(() => {
        countclick.cloneNode(true).play();
        beattext.textContent = '2!'
        setTimeout(() => {
            countclick.cloneNode(true).play();
            beattext.textContent = '3!'
                setTimeout(() => {
                countclick.cloneNode(true).play();
                beattext.textContent = '4!'
                setTimeout(() => {
                    beattext.textContent = 'Go!'
                    iskeepingbeats = true;
                    keepingbeats();
                }, 500)
            }, 500)
        }, 500)
    }, 500)
} 

iskeepingbeats = false;


function keepingbeats() {
    countclick.cloneNode(true).play();
    setInterval(() => {
        if(iskeepingbeats) {
            countclick.cloneNode(true).play();
        } else {
            return;
        }
    }, 500)
    //how to prevent getting offbeat?
}

document.addEventListener('keypress', (event) => {
    if(event.key == 1) {
        playclick.cloneNode(true).play();
    }
    //how to prevent holding?
})




const listenbutton = document.getElementById('listenbutton')
const listentext = document.getElementById('listentext')
const listenwrap = document.getElementById('listenwrap')
rhythmsound = new Audio('/audio/rhythms/1.mp3')

listenbutton.addEventListener('mousedown', () => {
    listenstartcountin();
})
rhythms = 0;
function listenstartcountin() {
    countclick.cloneNode(true).play();
    listentext.textContent = '1!'
    setTimeout(() => {
        countclick.cloneNode(true).play();
        listentext.textContent = '2!'
        setTimeout(() => {
            countclick.cloneNode(true).play();
            listentext.textContent = '3!'
                setTimeout(() => {
                countclick.cloneNode(true).play();
                listentext.textContent = '4!'
                setTimeout(() => {
                    listentext.textContent = 'Go!'
                    rhythms = 0;
                    listenrhythm();
                }, 500)
            }, 500)
        }, 500)
    }, 500)
} 

function listenrhythm() {
    randomrhythm = Math.floor(Math.random() * 8 + 1)
    rhythmsound.src = `/audio/rhythms/${randomrhythm}.mp3`
    rhythmsound.cloneNode(true).play();
    setTimeout(() => {
        if(rhythms >= 7) {
            return
        } else {
            rhythms++;
            listenrhythm();
        }
    }, 500)
}