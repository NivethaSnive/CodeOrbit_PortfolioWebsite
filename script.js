// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });

    });

});


// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") == "#" + current){
            link.classList.add("active");
        }

    });

});


// ===============================
// Fade Animation
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.2
});

sections.forEach(section=>{
    observer.observe(section);
});


// ===============================
// Resume Download Alert
// ===============================

const resumeBtn = document.querySelector(".resume-btn");

if(resumeBtn){

    resumeBtn.addEventListener("click",()=>{

        alert("Resume download started.");

    });

}


// ===============================
// GitHub Button
// ===============================

const githubBtns = document.querySelectorAll(".github-btn");

githubBtns.forEach(button=>{

    button.addEventListener("click",function(){

        window.open(this.dataset.link,"_blank");

    });

});
