
// Voor het openen van de navigatiemenu op Mobile 

const hamMenu = document.querySelector('.hamburger-button')
const mobileNav = document.querySelector('.NavMobile')

hamMenu.addEventListener('click', function() {

    mobileNav.classList.add('is-open')
})


// Voor het sluiten van de navigatiemenu op Mobile 

const sluitButton = document.querySelector('.sluit-button')

sluitButton.addEventListener('click', function() {

    mobileNav.classList.remove('is-open')
})
