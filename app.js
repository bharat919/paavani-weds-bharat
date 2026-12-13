const weddingDate = new Date("2027-02-15T23:49:00");

function updateCountdown() {

    const now = new Date();
    const difference = weddingDate - now;

    if (difference < 0) return;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    const d = document.getElementById("days");
    const h = document.getElementById("hours");
    const m = document.getElementById("minutes");
    const s = document.getElementById("seconds");

    if(d) d.textContent = days;
    if(h) h.textContent = hours;
    if(m) m.textContent = minutes;
    if(s) s.textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown,1000);

/* MUSIC */

const musicBtn =
document.getElementById("musicBtn");

const music =
document.getElementById("music");

if(musicBtn && music){

    musicBtn.addEventListener("click",()=>{

        if(music.paused){

            music.play();

            musicBtn.innerHTML =
            "⏸ Pause Music";

        }else{

            music.pause();

            musicBtn.innerHTML =
            "🎵 Play Music";
        }

    });

}

/* AUTO SCROLL */

let autoScrolling = false;

const scrollBtn =
document.getElementById("scrollBtn");

if(scrollBtn){

scrollBtn.addEventListener(
"click",
()=>{

autoScrolling =
!autoScrolling;

scrollBtn.innerHTML =
autoScrolling
? "⏸ Stop Scroll"
: "⬇ Auto Scroll";

});

}

setInterval(()=>{

if(autoScrolling){

window.scrollBy(0,1);

}

},20);

/* LANGUAGE BUTTON */

const langBtn =
document.getElementById("langBtn");

if(langBtn){

langBtn.addEventListener(
"click",
()=>{

alert(
"Telugu language switch can be connected later."
);

});

}

/* =====================================
   ROSE PETALS + AKSHINTALU
===================================== */

function createBlessings() {

    for(let i = 0; i < 60; i++) {

        const item =
        document.createElement("div");

        item.classList.add(
            "fall-item"
        );

        const random =
        Math.random();

        if(random < 0.5){

            item.classList.add(
                "rice"
            );

        }else if(random < 0.8){

            item.classList.add(
                "red-rose"
            );

        }else{

            item.classList.add(
                "pink-rose"
            );

        }

        item.style.left =
        Math.random()*100+"vw";

        item.style.opacity =
        0.4 + Math.random()*0.6;

        const size =
        12 + Math.random()*14;

        item.style.width =
        size + "px";

        item.style.height =
        size + "px";

        item.style.animationDuration =
        12 + Math.random()*10 + "s";

        item.style.animationDelay =
        Math.random()*10 + "s";

        document.body.appendChild(
            item
        );

    }

}

createBlessings();

/* =====================================
   EFFECTS TOGGLE
===================================== */

let effectsEnabled = true;

const effectsBtn =
document.getElementById("effectsBtn");

if(effectsBtn){

    effectsBtn.addEventListener(
        "click",
        () => {

            effectsEnabled =
            !effectsEnabled;

            const items =
            document.querySelectorAll(
                ".fall-item"
            );

            items.forEach(item => {

                item.style.animationPlayState =
                effectsEnabled
                ? "running"
                : "paused";

            });

            effectsBtn.innerHTML =
            effectsEnabled
            ? "🌾 Effects On"
            : "⏸ Effects Off";

        }
    );

}