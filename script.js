const hamburger = document.getElementById("hamburger")
const nav = document.getElementById("nav-menu")

hamburger.addEventListener("click", () => {
nav.classList.toggle("active")
})


// smooth scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault()

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior:"smooth"
})

})

})