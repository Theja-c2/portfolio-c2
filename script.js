// Typing Animation

var typed = new Typed('.typing', {

    strings: [
        'Web Developer',
        'Software Developer',
        'Java Programmer',
        'AI Enthusiast'
    ],

    typeSpeed: 100,
    backSpeed: 60,
    loop: true

});



// Dark / Light Mode Toggle

const toggleBtn = document.querySelector('.toggle-btn');

toggleBtn.onclick = () => {

    document.body.classList.toggle('light-mode');

    const icon = toggleBtn.querySelector('i');

    if(document.body.classList.contains('light-mode')){

        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');

    }
    else{

        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');

    }
};




// Active Navbar Link on Scroll

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('.navbar a');

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){

            navLinks.forEach(links => {
                links.classList.remove('active');
            });

            document
            .querySelector('.navbar a[href*=' + id + ']')
            .classList.add('active');
        }

    });

};




// Smooth Scroll Effect

document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });

    });

});




// Scroll Reveal Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }

    });

});

const hiddenElements = document.querySelectorAll(
    '.skill-box, .project-box, .cert-box, .about-content, .home-content'
);

hiddenElements.forEach((el) => observer.observe(el));