/* ALERT TO WELCOME TO MY PORTFOLIO WHEN OPENING THE PAGE */

alert('Welcome to my portfolio')

/* THIS IS USED TO PUT A RED BACKGROUND COLOR ON THE BUTTONS OF THE NAV IN A DESKTOP SCREEN */

const links = document.querySelectorAll('.nav__link')

links.forEach(function(link) {
    link.addEventListener('click', function(){
        link.classList.toggle('visible')
    })
})


/* THIS IS USED TO SHOW A PHOTO OF ME WHEN CLICKING ON MY NAME AT THE TOP LEFT OF THE CORNER */

const header__figure = document.querySelector('.header__figure')

header__figure.addEventListener('click', function(){
    header__figure.classList.toggle('visible')
})