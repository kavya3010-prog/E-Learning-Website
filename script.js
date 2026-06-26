// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});


// ===============================
// DARK MODE
// ===============================

const darkBtn = document.getElementById("darkMode");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkBtn.classList.remove("fa-moon");
        darkBtn.classList.add("fa-sun");
    }else{
        darkBtn.classList.remove("fa-sun");
        darkBtn.classList.add("fa-moon");
    }
});


// ===============================
// BACK TO TOP BUTTON
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});


// ===============================
// COURSE SEARCH
// ===============================

const searchInput = document.getElementById("search");
const courses = document.querySelectorAll(".course");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    courses.forEach(course => {

        const title = course.querySelector("h3").textContent.toLowerCase();

        if(title.includes(value)){
            course.style.display = "block";
        }else{
            course.style.display = "none";
        }

    });

});


// ===============================
// CONTACT FORM VALIDATION
// ===============================

const form = document.querySelector("form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input=>{

        if(input.value.trim()===""){

            valid=false;

            input.style.borderColor="red";

        }else{

            input.style.borderColor="#6a5cff";

        }

    });

    if(valid){

        alert("Message Sent Successfully!");

        form.reset();

    }else{

        alert("Please fill all fields.");

    }

});


// ===============================
// NEWSLETTER
// ===============================

const newsBtn=document.querySelector(".newsletter button");

const newsInput=document.querySelector(".newsletter input");

newsBtn.addEventListener("click",()=>{

    if(newsInput.value===""){

        alert("Enter your email!");

    }else{

        alert("Thank you for subscribing!");

        newsInput.value="";

    }

});


// ===============================
// ENROLL BUTTONS
// ===============================

document.querySelectorAll(".course button").forEach(button=>{

button.addEventListener("click",()=>{

alert("🎉 Congratulations!\nYou have enrolled successfully.");

});

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


// ===============================
// ACTIVE NAV LINK
// ===============================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("#menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

const height=section.clientHeight;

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


// ===============================
// STATS COUNTER ANIMATION
// ===============================

const counters=document.querySelectorAll(".stats h2");

let started=false;

window.addEventListener("scroll",()=>{

const stats=document.querySelector(".stats");

if(!started && window.scrollY>stats.offsetTop-500){

started=true;

counters.forEach(counter=>{

const target=parseInt(counter.innerText);

let count=0;

const speed=target/100;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count)+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

};

update();

});

}

});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements=document.querySelectorAll(
".card,.course,.teacher,.review"
);

function reveal(){

const windowHeight=window.innerHeight;

revealElements.forEach(el=>{

const top=el.getBoundingClientRect().top;

if(top<windowHeight-100){

el.style.opacity="1";

el.style.transform="translateY(0)";

}

});

}

revealElements.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(50px)";

el.style.transition=".8s";

});

window.addEventListener("scroll",reveal);

reveal();


// ===============================
// LOADING MESSAGE
// ===============================

window.onload=()=>{

console.log("EduLearn Website Loaded Successfully!");

};