ffcpffc fp f/* r cf===================== ================
   GOLDEN CROWN ACADEMY
   PROFESSIONALfftfrfrc c rfr4fcff4rcfr WEBSITE JAVASCRIPT
============fc===cfcff4frfffr4 4 nff====================== */
fr
rffr
/* ========fpc04cc44ffff=================1,  p n 
   COUNTER ANIMATION
========================== */

function animateCounter(
    id,
    start,
    end,
    duration
){

    let obj =
    document.getElementById(id);

    let range = end - start;

    let current = start;

    let increment =
    end > start ? 1 : -1;

    let stepTime =
    Math.abs(
        Math.floor(
            duration / range
        )
    );

    let timer =
    setInterval(function(){

        current += increment;

        obj.textContent =
        current;

        if(current === end){

            clearInterval(timer);

        }

    }, stepTime);

}


/* Run Counters */

animateCounter(
    "students",
    0,
    850,
    2000
);

animateCounter(
    "teachers",
    0,
    65,
    2000
);

animateCounter(
    "graduates",
    0,
    1200,
    2000
);

animateCounter(
    "awards",
    0,
    45,
    2000
);



/* ==========================
   SCROLL REVEAL EFFECT
========================== */

const revealElements =
document.querySelectorAll(

    ".card, .program, .vm-card"

);

window.addEventListener(

    "scroll",

    revealOnScroll

);

function revealOnScroll(){

    revealElements.forEach(

        function(element){

            let windowHeight =
            window.innerHeight;

            let revealTop =
            element.getBoundingClientRect().top;

            let revealPoint = 100;

            if(
                revealTop <
                windowHeight - revealPoint
            ){

                element.classList.add(
                    "active"
                );

            }

        }

    );

}



/* ==========================
   NAVIGATION ACTIVE LINK
========================== */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(

    "nav ul li a"

);

window.addEventListener(

    "scroll",

    () => {

        let current = "";

        sections.forEach(

            section => {

                const sectionTop =
                section.offsetTop;

                const sectionHeight =
                section.clientHeight;

                if(
                    pageYOffset >=
                    sectionTop - 200
                ){

                    current =
                    section.getAttribute("id");

                }

            }

        );

        navLinks.forEach(

            link => {

                link.classList.remove(
                    "active-link"
                );

                if(
                    link.href.includes(
                        current
                    )
                ){

                    link.classList.add(
                        "active-link"
                    );

                }

            }

        );

    }

);



/* ==========================
   BACK TO TOP BUTTON
========================== */

let backToTop =
document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.id = "topBtn";

document.body.appendChild(
    backToTop
);

backToTop.style.position =
"fixed";

backToTop.style.bottom =
"20px";

backToTop.style.right =
"20px";

backToTop.style.padding =
"12px 18px";

backToTop.style.border =
"none";

backToTop.style.borderRadius =
"50%";

backToTop.style.background =
"#081c4b";

backToTop.style.color =
"white";

backToTop.style.fontSize =
"22px";

backToTop.style.cursor =
"pointer";

backToTop.style.display =
"none";

backToTop.style.zIndex =
"999";

window.addEventListener(

    "scroll",

    function(){

        if(

            document.body.scrollTop > 300 ||

            document.documentElement.scrollTop > 300

        ){

            backToTop.style.display =
            "block";

        }

        else{

            backToTop.style.display =
            "none";

        }

    }

);

backToTop.addEventListener(

    "click",

    function(){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

);



/* ==========================
   DYNAMIC FOOTER YEAR
========================== */

const footer =
document.querySelector(

    ".footer-bottom"

);

if(footer){

    const currentYear =
    new Date().getFullYear();

    footer.innerHTML =

    "© " +

    currentYear +

    " GOLDEN CROWN ACADEMY. All Rights Reserved.";

}



/* ==========================
   IMAGE GALLERY HOVER EFFECT
========================== */

const galleryImages =
document.querySelectorAll(

    ".gallery img"

);

galleryImages.forEach(

    image => {

        image.addEventListener(

            "mouseover",

            function(){

                this.style.transform =
                "scale(1.05)";

            }

        );

        image.addEventListener(

            "mouseout",

            function(){

                this.style.transform =
                "scale(1)";

            }

        );

    }

);



/* ==========================
   HERO TEXT TYPING EFFECT
========================== */

const heroTitle =
document.querySelector(

    ".hero h1"

);

if(heroTitle){

    let originalText =
    heroTitle.textContent;

    heroTitle.textContent = "";

    let i = 0;

    function typeWriter(){

        if(
            i < originalText.length
        ){

            heroTitle.textContent +=

            originalText.charAt(i);

            i++;

            setTimeout(
                typeWriter,
                60
            );

        }

    }

    typeWriter();

}



/* ==========================
   WELCOME ALERT
========================== */

window.addEventListener(

    "load",

    function(){

        console.log(

        "Welcome to Golden Crown Academy"

        );

    }

);



/* ==========================
   ADMISSION BUTTON EFFECT
========================== */

const buttons =
document.querySelectorAll(

    ".btn"

);

buttons.forEach(

    button => {

        button.addEventListener(

            "click",

            function(){

                alert(

                "Admission Portal Coming Soon!"

                );

            }

        );

    }

);



/* ==========================
   PAGE LOADED
========================== */

document.addEventListener(

    "DOMContentLoaded",

    function(){

        console.log(

        "Website Loaded Successfully"

        );

    }

);

