/*====================================================
        BIODIVERSITY EXPLORER PRO
              SCRIPT.JS
=====================================================*/

/*================ PRELOADER ================*/

window.addEventListener("load", () => {

const preloader = document.getElementById("preloader");

setTimeout(() => {

preloader.style.opacity = "0";

preloader.style.visibility = "hidden";

},1200);

});

/*================ STICKY NAVBAR ================*/

const header = document.getElementById("header");

window.addEventListener("scroll",()=>{

if(window.scrollY > 60){

header.style.background="rgba(20,20,20,.75)";

header.style.backdropFilter="blur(15px)";

header.style.boxShadow="0 8px 20px rgba(0,0,0,.25)";

}

else{

header.style.background="transparent";

header.style.boxShadow="none";

}

});

/*================ MOBILE MENU ================*/

const menuBtn=document.querySelector(".menu-btn");

const navMenu=document.querySelector(".nav-menu");

menuBtn.addEventListener("click",()=>{

navMenu.classList.toggle("show");

});

/*================ SCROLL TO TOP ================*/

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/*================ COUNTER ANIMATION ================*/

const counters=document.querySelectorAll(".counter");

const speed=150;

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const inc=target/speed;

if(count<target){

counter.innerText=Math.ceil(count+inc);

setTimeout(update,20);

}

else{

counter.innerText=target.toLocaleString();

}

};

update();

});

/*================ SCROLL REVEAL ================*/

const reveals=document.querySelectorAll(

".stat-box,.category-card,.species-card,.gallery-grid img,.video-box,.cta,.footer-container"

);

function reveal(){

for(let i=0;i<reveals.length;i++){

let windowHeight=window.innerHeight;

let revealTop=reveals[i].getBoundingClientRect().top;

let revealPoint=120;

if(revealTop<windowHeight-revealPoint){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll",reveal);

reveal();

/*================ IMAGE HOVER EFFECT ================*/

const images=document.querySelectorAll(

".gallery-grid img,.category-card img,.species-card img"

);

images.forEach(img=>{

img.addEventListener("mousemove",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});

/*================ BUTTON RIPPLE EFFECT ================*/

const buttons=document.querySelectorAll(".btn");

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

/*================ SMOOTH PAGE LINKS ================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))

.scrollIntoView({

behavior:"smooth"

});

});

});

/*================ PARALLAX HERO ================*/

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

let offset=window.pageYOffset;

hero.style.backgroundPositionY=offset*0.4+"px";

});

/*================ FLOATING ANIMATION ================*/

const leaves=document.querySelectorAll(".leaf");

leaves.forEach((leaf,index)=>{

leaf.style.animationDelay=index+"s";

});

/*================ CURRENT YEAR ================*/

const year=document.getElementById("year");

if(year){

year.innerHTML=new Date().getFullYear();

}

console.log("🌍 Biodiversity Explorer Loaded Successfully");

/*=========================================================
        BIODIVERSITY EXPLORER - SCRIPT.JS
=========================================================*/

/*==================== STICKY HEADER ====================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

if(window.scrollY > 80){

header.classList.add("scrolled");

}else{

header.classList.remove("scrolled");

}

});

/*==================== MOBILE MENU ====================*/

const menuBtn = document.querySelector(".menu-btn");

const navMenu = document.querySelector(".nav-menu");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navMenu.classList.toggle("active");

});

}

/*==================== SCROLL TO TOP ====================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(topBtn){

topBtn.style.display = window.scrollY > 300 ? "block" : "none";

}

});

if(topBtn){

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}

/*==================== PASSWORD TOGGLE ====================*/

const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

if(password && togglePassword){

togglePassword.addEventListener("click",()=>{

const type = password.getAttribute("type")==="password" ? "text" : "password";

password.setAttribute("type",type);

togglePassword.classList.toggle("fa-eye");

togglePassword.classList.toggle("fa-eye-slash");

});

}

/*==================== GALLERY IMAGE PREVIEW ====================*/

const preview = document.getElementById("imagePreview");

const previewImg = document.getElementById("previewImage");

const galleryImages = document.querySelectorAll(".gallery-grid img");

const closePreview = document.querySelector(".close-preview");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

if(preview){

preview.style.display="flex";

previewImg.src = img.src;

}

});

});

if(closePreview){

closePreview.addEventListener("click",()=>{

preview.style.display="none";

});

}

if(preview){

preview.addEventListener("click",(e)=>{

if(e.target===preview){

preview.style.display="none";

}

});

}

/*==================== FADE ANIMATION ====================*/

const fadeElements = document.querySelectorAll(

".card,.species-card,.category-card,.stat-box,.gallery-section,.contact-box,.mission-card,.timeline-item"

);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade");

setTimeout(()=>{

entry.target.classList.add("show");

},100);

}

});

},{

threshold:0.15

});

fadeElements.forEach(item=>{

observer.observe(item);

});

/*==================== BUTTON RIPPLE ====================*/

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

const circle = document.createElement("span");

const size = Math.max(this.clientWidth,this.clientHeight);

circle.style.width = size + "px";

circle.style.height = size + "px";

circle.style.left = e.offsetX - size/2 + "px";

circle.style.top = e.offsetY - size/2 + "px";

circle.style.position = "absolute";

circle.style.background = "rgba(255,255,255,.5)";

circle.style.borderRadius = "50%";

circle.style.transform = "scale(0)";

circle.style.animation = "ripple .6s linear";

circle.style.pointerEvents = "none";

this.style.position = "relative";

this.style.overflow = "hidden";

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});

/*==================== RIPPLE KEYFRAME ====================*/

const style = document.createElement("style");

style.innerHTML = `

@keyframes ripple{

to{

transform:scale(4);

opacity:0;

}

}

`;

document.head.appendChild(style);


/*=========================================================
        BIODIVERSITY DIGITAL BOOK
=========================================================*/

const pages = document.querySelectorAll(".page");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let current = 0;
let autoFlip;

/* Page order */
pages.forEach((page,index)=>{

page.style.zIndex = pages.length-index;
page.setAttribute("data-page",index+1);

});

/*================ NEXT =================*/

function nextPage(){

if(current>=pages.length) return;

pages[current].classList.add("flipped");

pages[current].style.zIndex=current;

current++;

updateButtons();

}

/*================ PREVIOUS =================*/

function prevPage(){

if(current<=0) return;

current--;

pages[current].classList.remove("flipped");

pages[current].style.zIndex=pages.length-current;

updateButtons();

}

/*================ BUTTON =================*/

if(nextBtn){

nextBtn.onclick=()=>{

stopAuto();

nextPage();

};

}

if(prevBtn){

prevBtn.onclick=()=>{

stopAuto();

prevPage();

};

}

/*================ AUTO TURN =================*/

function startAuto(){

autoFlip=setInterval(()=>{

if(current<pages.length){

nextPage();

}
else{

clearInterval(autoFlip);

}

},5000);

}

function stopAuto(){

clearInterval(autoFlip);

}

/*================ STATUS =================*/

function updateButtons(){

if(prevBtn)

prevBtn.disabled=(current===0);

if(nextBtn)

nextBtn.disabled=(current===pages.length);

}

/*================ START =================*/

updateButtons();

startAuto();
/*==================== END ====================*/