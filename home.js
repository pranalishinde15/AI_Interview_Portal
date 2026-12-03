
function startInterview() {
    alert("Welcome to Virtual Interview Practice!");


}


function login() {
   
    window.location.href = "login.html";
}


function signup() {
 
    window.location.href = "signup.html";
}


function exploreCategories() {

    const section = document.getElementById("categories");

    section.scrollIntoView({
        behavior: "smooth"
    });
}


function selectCategory(category) {

    alert(
        "You selected: " +
        category +
        "\n\nInterview practice will start here."
    );
}
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

const cards = document.querySelectorAll(
    ".about-card, .feature-card, .category-card"
);

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


cards.forEach(function(card) {

    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";
    card.style.transition = "0.6s ease";

    observer.observe(card);

});