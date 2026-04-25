/* ---------- NAVBAR TOGGLE ---------- */
function toggleMenu() {
    const nav = document.getElementById("navLinks");
    const btn = document.getElementById("menuToggle");

    nav.classList.toggle("active");
    if (btn) btn.classList.toggle("open");
}

/* Close mobile nav when clicking a link, toggle dropdown on mobile */
document.querySelectorAll("#navLinks > li > a").forEach(a => {
    a.addEventListener("click", function (e) {

        const isDropdownToggle =
            this.parentElement.classList.contains("dropdown");

        if (isDropdownToggle && window.innerWidth <= 992) {
            e.preventDefault();
            this.parentElement.classList.toggle("active");
            return;
        }

        if (window.innerWidth <= 992 && !isDropdownToggle) {
            const nav = document.getElementById("navLinks");
            const btn = document.getElementById("menuToggle");

            nav.classList.remove("active");
            if (btn) btn.classList.remove("open");
        }
    });
});

/* Close mobile nav when clicking outside */
document.addEventListener("click", (e) => {
    const nav = document.getElementById("navLinks");
    const menuBtn = document.querySelector(".menu-icon");

    if (!nav || !menuBtn) return;

    if (
        !nav.contains(e.target) &&
        !menuBtn.contains(e.target) &&
        window.innerWidth <= 992
    ) {
        nav.classList.remove("active");
        menuBtn.classList.remove("open");
    }
});

/* Close menu when resizing back to desktop */
window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
        const nav = document.getElementById("navLinks");
        const menuBtn = document.querySelector(".menu-icon");

        if (nav) nav.classList.remove("active");
        if (menuBtn) menuBtn.classList.remove("open");
    }
});

/* ---------- HERO CAROUSEL ---------- */
(function () {

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    let index = 0;
    let interval;

    function showSlide(i) {
        slides.forEach(s => s.classList.remove("active"));
        dots.forEach(d => d.classList.remove("active"));

        slides[i].classList.add("active");
        if (dots[i]) dots[i].classList.add("active");

        index = i;
    }

    window.goToSlide = function (i) {
        showSlide(i);
        restart();
    };

    function next() {
        index = (index + 1) % slides.length;
        showSlide(index);
    }

    function restart() {
        clearInterval(interval);
        interval = setInterval(next, 5000);
    }

    restart();

})();

/* ---------- SUCCESS STORIES ---------- */
(function () {

    const stories = document.querySelectorAll(".story");
    const count = document.getElementById("storyCount");

    let storyIndex = 0;
    let storyInterval;

    function showStory(i) {
        stories.forEach(s => s.classList.remove("active"));

        storyIndex = (i + stories.length) % stories.length;
        stories[storyIndex].classList.add("active");

        if (count)
            count.innerText = `${storyIndex + 1} / ${stories.length}`;
    }

    window.nextStory = function () {
        showStory(storyIndex + 1);
        restartStory();
    };

    window.prevStory = function () {
        showStory(storyIndex - 1);
        restartStory();
    };

    function restartStory() {
        clearInterval(storyInterval);
        storyInterval = setInterval(
            () => showStory(storyIndex + 1),
            6000
        );
    }

    restartStory();

})();

/* ---------- EXPAND CARDS ---------- */
const expandData = [
    {
        title: "AI Automation & Consulting",
        img: "Images/002-What we do/AI & Automation.jpeg",
        desc: "Advanced AI consulting helping businesses automate operations, improve efficiency and achieve measurable growth outcomes."
    },
    {
        title: "ERP & CRM Solutions",
        img: "Images/002-What we do/ERP & CRM.jpeg",
        desc: "Complete ERP and CRM ecosystems integrating departments and enabling data-driven decision making."
    },
    {
        title: "Technology Transformation",
        img: "Images/002-What we do/Technology Transformation.jpeg",
        desc: "Modern technology transformation strategy including cloud migration and scalable architecture design."
    },
    {
        title: "Digital & CX Solutions",
        img: "Images/002-What we do/Digital & CX.jpeg",
        desc: "Customer experience transformation combining UX design, analytics and digital platforms."
    }
];

function openExpand(i) {

    const services = document.getElementById("services");
    const expanded = document.getElementById("expanded");

    document.getElementById("expandTitle").innerText = expandData[i].title;
    document.getElementById("expandDesc").innerText = expandData[i].desc;
    document.getElementById("expandImg").src = expandData[i].img;
    document.getElementById("expandImg").alt = expandData[i].title;

    services.style.display = "none";
    expanded.classList.add("active");

    window.scrollTo({
        top: expanded.offsetTop - 80,
        behavior: "smooth"
    });
}

function closeExpand() {

    const services = document.getElementById("services");
    const expanded = document.getElementById("expanded");

    expanded.classList.remove("active");
    services.style.display = "block";

    window.scrollTo({
        top: services.offsetTop - 80,
        behavior: "smooth"
    });
}

window.openExpand = openExpand;
window.closeExpand = closeExpand;
window.toggleMenu = toggleMenu;
