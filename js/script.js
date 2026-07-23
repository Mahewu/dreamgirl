/* ==========================================
   DREAM.GIRL WEBSITE
   VERSION 4
========================================== */

window.onload = function () {

    window.scrollTo(0, 0);

};

gsap.registerPlugin();

/* ==========================================
   INTRO
========================================== */

const tl = gsap.timeline();

tl

.fromTo(
    "#scene1",
    {
        opacity:0,
        y:50
    },
    {
        opacity:1,
        y:0,
        duration:2
    }
)

.to(
    "#scene1",
    {
        opacity:0,
        duration:1.5
    },
    "+=2"
)

.fromTo(
    "#scene2",
    {
        opacity:0,
        y:50
    },
    {
        opacity:1,
        y:0,
        duration:2
    }
)

.to(
    "#scene2",
    {
        opacity:0,
        duration:1.5
    },
    "+=2"
)

.fromTo(
    "#scene3",
    {
        opacity:0,
        scale:.8
    },
    {
        opacity:1,
        scale:1,
        duration:2
    }
)

.to(
    "#scene3",
    {
        opacity:0,
        duration:1.5
    },
    "+=2"
)

.to(
    "#intro",
    {
        opacity:0,
        duration:2
    }
)

.to(
    "#hero",
    {
        opacity:1,
        duration:2
    },
    "-=1"
)

.call(function(){

    document
    .getElementById("intro")
    .style.display="none";

    document.body.style.overflow="auto";

});




/* ==========================================
   BUTTON
========================================== */

const button = document.getElementById("startButton");

const music = document.getElementById("bgMusic");

button.addEventListener("click", () => {

    music.volume = 0.25;

    music.play().catch(err => {
        console.log("Music couldn't start:", err);
    });

    gsap.to(window,{

        duration:2,

        scrollTo:"#dream",

        ease:"power2.inOut"

    });

});





/* ==========================================
   DREAM SECTION ANIMATION
========================================== */

gsap.from(".dream-content h2",{

    scrollTrigger:{

        trigger:"#dream",

        start:"top center"

    },

    opacity:0,

    y:80,

    duration:2

});

gsap.from(".dream-content p",{

    scrollTrigger:{

        trigger:"#dream",

        start:"top center"

    },

    opacity:0,

    y:60,

    stagger:.5,

    duration:1.5

});

















/* ==========================================
SCENE 5
========================================== */

const yesButton = document.getElementById("yesButton");

yesButton.addEventListener("click", () => {

    // Show the date reveal first
    gsap.to("#question", {

        opacity: 0,

        duration: 1,

        onComplete: () => {

            document.getElementById("question").style.display = "none";

            const reveal = document.getElementById("dateReveal");

            reveal.style.display = "flex";

            gsap.from(".date-card", {

                opacity: 0,

                scale: 0.8,

                duration: 1.5,

                ease: "back.out(1.7)"

            });

            // After 6 seconds, open WhatsApp
            setTimeout(() => {

                const phone = "27764118032"; // Replace with your number

                const message = encodeURIComponent(
`Hi Lucas ❤️

Yes... I'd love to go on a date with you. 🥹❤️

I can't wait. 🌹`
                );

                window.open(
                    `https://wa.me/${phone}?text=${message}`,
                    "_blank"
                );

            }, 10000);

        }

    });

});




/* ==========================================
DECLINE BUTTON
========================================== */

const declineButton = document.getElementById("declineButton");

declineButton.addEventListener("click", function () {

    const answer = confirm(
        "Are you sure? ❤️\n\nNo matter what your answer is, thank you for taking the time to experience something I made just for you."
    );

    if(answer){

        document.querySelector(".question-content").innerHTML = `

            <h1 style="font-family:'Great Vibes',cursive;font-size:60px;color:#fff;">
                ❤️ Thank You ❤️
            </h1>

            <p style="font-size:24px;line-height:2;margin-top:30px;">

                Thank you for taking the time to go through this little story.

                <br><br>

                No matter what your answer is,

                you'll always have my respect.

                <br><br>

                I hope today leaves you with a smile.

                🌹

            </p>

        `;

    }

});




/* ==========================================
AUTO SCROLL FROM DREAM TO QUESTION
========================================== */

ScrollTrigger.create({

    trigger: "#dream",

    start: "top center",

    once: true,

    onEnter: () => {

        const hint = document.createElement("div");

        hint.innerHTML = "❤️ One last thing...";

        hint.style.position = "fixed";
        hint.style.bottom = "40px";
        hint.style.left = "50%";
        hint.style.transform = "translateX(-50%)";
        hint.style.padding = "15px 30px";
        hint.style.background = "rgba(0,0,0,0.7)";
        hint.style.color = "white";
        hint.style.borderRadius = "50px";
        hint.style.fontSize = "20px";
        hint.style.zIndex = "9999";
        hint.style.opacity = "0";

        document.body.appendChild(hint);

        gsap.to(hint, {

            opacity: 1,

            duration: 1

        });

        setTimeout(() => {

            gsap.to(hint, {

                opacity: 0,

                duration: 1,

                onComplete: () => hint.remove()

            });

            gsap.to(window, {

                duration: 2.5,

                scrollTo: "#question",

                ease: "power2.inOut"

            });

        }, 10000);

    }

});