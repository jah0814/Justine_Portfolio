/* =========================
   JUSTINE LANCE C. SUAREZ PORTFOLIO
   DYNAMIC CONTENT SYSTEM
========================= */

/* ABOUT / SKILLS DATA */
const skills = [
{
title: "HTML",
desc: "Structure of web pages"
},
{
title: "CSS",
desc: "Styling and responsive design"
},
{
title: "JavaScript",
desc: "Interactive web functionality"
},
{
title: "PHP (Basic)",
desc: "Backend and database handling"
}
];

/* PROJECTS DATA */
const projects = [
{
title: "Student Management System",
desc: "A simple CRUD system for managing student records."
},
{
title: "Portfolio Website",
desc: "Personal responsive portfolio built with HTML, CSS, JS."
},
{
title: "Login UI Design",
desc: "Modern login interface with validation effects."
},
{
title: "Mini E-Commerce Layout",
desc: "Frontend product layout with cart UI concept."
}
];

/* TEAM (NOW PERSONAL INFO SECTION) */
const profile = [
{
title: "Justine Lance C. Suarez",
desc: "Web Development Student | Front-End Developer"
}
];

/* UNIVERSAL RENDER FUNCTION */
function renderData(data, id) {
const container = document.getElementById(id);

if (!container) return;

data.forEach(item => {
const card = document.createElement("div");
card.classList.add("card");

const title = document.createElement("h3");
title.textContent = item.title;

const desc = document.createElement("p");
desc.textContent = item.desc;

card.appendChild(title);
card.appendChild(desc);
container.appendChild(card);
});
}

/* RENDERING */
renderData(skills, "skills-container");
renderData(projects, "projects-container");
renderData(profile, "profile-container");


/* CONTACT FORM VALIDATION */
const form = document.querySelector(".contact-form");

if (form) {
form.addEventListener("submit", function(e) {
e.preventDefault();

const inputs = form.querySelectorAll("input, textarea");

let valid = true;

inputs.forEach(input => {
if (input.value.trim() === "") {
valid = false;
}
});

if (valid) {
alert("Message sent successfully to Justine Lance C. Suarez!");
form.reset();
} else {
alert("Please complete all fields.");
}

});
}


/* CARD ANIMATION ON SCROLL */
function revealCards() {
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
const top = card.getBoundingClientRect().top;
const screen = window.innerHeight - 100;

if (top < screen) {
card.classList.add("show");
}
});
}

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);


/* LIVE YEAR FOOTER */
const footer = document.querySelector("footer p");
if (footer) {
footer.innerHTML = `© ${new Date().getFullYear()} Justine Lance C. Suarez Portfolio`;
}

document.addEventListener("DOMContentLoaded", () => {

const toggleBtn = document.getElementById("theme-toggle");
const icon = toggleBtn.querySelector(".icon");

const body = document.body;

/* load saved theme */
if (localStorage.getItem("theme") === "dark") {
body.classList.add("dark");
icon.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {

body.classList.toggle("dark");

/* animation feel */
toggleBtn.style.transform = "scale(0.9)";
setTimeout(() => {
toggleBtn.style.transform = "scale(1)";
}, 150);

if (body.classList.contains("dark")) {
icon.textContent = "☀️";
localStorage.setItem("theme", "dark");
} else {
icon.textContent = "🌙";
localStorage.setItem("theme", "light");
}

});

});


