const text = "Frontend Web Developer";
const typingElement = document.getElementById("typing");
let index = 0;
function typeEffect() {
    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 70);
    }
}
document.addEventListener("DOMContentLoaded", typeEffect);

const reveals = document.querySelectorAll(".section, .project-card");
function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < triggerBottom) element.classList.add("active");
    });
}
reveals.forEach(el => el.classList.add("reveal"));
window.addEventListener("scroll", revealOnScroll);

const toggleBtn = document.getElementById("theme-toggle");
const toggleBtnSidebar = document.getElementById("theme-toggle-sidebar");
function toggleTheme() {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    toggleBtn.textContent = isLight ? "☀️" : "🌙";
    if (toggleBtnSidebar) toggleBtnSidebar.textContent = isLight ? "☀️" : "🌙";
}
if (toggleBtn) toggleBtn.addEventListener("click", toggleTheme);
if (toggleBtnSidebar) toggleBtnSidebar.addEventListener("click", toggleTheme);

window.addEventListener("scroll", () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.querySelector(".progress-bar").style.width = scrolled + "%";
});

const skillFills = document.querySelectorAll('.fill');
function animateSkills() {
    const trigger = window.innerHeight * 0.85;
    skillFills.forEach(fill => {
        const top = fill.getBoundingClientRect().top;
        if (top < trigger && !fill.classList.contains('animated')) {
            fill.style.width = fill.dataset.width + '%';
            fill.classList.add('animated');
        }
    });
}
window.addEventListener('scroll', animateSkills);

const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('close-sidebar');
if (hamburger && sidebar) hamburger.addEventListener('click', () => sidebar.classList.add('open'));
if (closeSidebar && sidebar) closeSidebar.addEventListener('click', () => sidebar.classList.remove('open'));
document.addEventListener('click', e => {
    if (sidebar && !sidebar.contains(e.target) && hamburger && !hamburger.contains(e.target)) {
        sidebar.classList.remove('open');
    }
});