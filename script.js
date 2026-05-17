/* CARD SCROLL ANIMATION */

const cards = document.querySelectorAll(".card");

function revealCards() {

  cards.forEach(card => {

    const top = card.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){

      card.classList.add("show");

    }

  });

}

window.addEventListener("scroll", revealCards);

window.addEventListener("load", revealCards);

/* MOBILE NAVIGATION */

const hamburger = document.getElementById("hamburger");

const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {

  mobileMenu.classList.toggle("active");

});