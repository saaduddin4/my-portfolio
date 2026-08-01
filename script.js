// =========================
// TYPING ANIMATION
// =========================

var typed = new Typed(".typing", {
    strings: [
        "Python Developer",
        "Software Developer"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});


// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(
    ".about-box,.skill-card,.project-card,.education,.contact-box"
);

function revealOnScroll() {

    revealElements.forEach((el) => {

        const windowHeight = window.innerHeight;
        const top = el.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach((el)=>{

    el.style.opacity="0";
    el.style.transform="translateY(70px)";
    el.style.transition="all .8s ease";

});

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();


// =========================
// HEADER COLOR CHANGE
// =========================

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.background="rgba(5,8,22,.95)";

}
else{

header.style.background="rgba(5,8,22,.75)";

}

});


// =========================
// ACTIVE NAVBAR
// =========================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// =========================
// SCROLL TO TOP BUTTON
// =========================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="25px";
topBtn.style.right="25px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.cursor="pointer";
topBtn.style.fontSize="22px";
topBtn.style.background="#38b8ef";
topBtn.style.color="#141313";
topBtn.style.display="none";
topBtn.style.boxShadow="0 0 20px #38bdf8";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

};


// =========================
// IMAGE EFFECT
// =========================

const image=document.querySelector(".hero-img img");

image.addEventListener("mousemove",()=>{

image.style.transform="scale(1.05)";

});

image.addEventListener("mouseleave",()=>{

image.style.transform="scale(1)";

});


// =========================
// CARD HOVER EFFECT
// =========================

const cards=document.querySelectorAll(".skill-card,.project-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


// =========================
// BUTTON RIPPLE EFFECT
// =========================

const buttons=document.querySelectorAll(".btn,.btn-outline");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

let x=e.clientX-e.target.offsetLeft;

let y=e.clientY-e.target.offsetTop;

let ripple=document.createElement("span");

ripple.style.left=x+"px";
ripple.style.top=y+"px";

ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});