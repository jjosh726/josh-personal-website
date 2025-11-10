let isMobileMenuOpen = false;

// let screenOpacity = 1;
// const blackScreen = document.querySelector('.js-black-screen')

// intervalID = setInterval(() => {
//     console.log('cheese')
//     screenOpacity -= 0.03

//     blackScreen.style.opacity = `${screenOpacity}`

//     if (screenOpacity < 0) {
//         clearInterval(intervalID);
//     }
// }, 10)

document.querySelector('.js-hamburger-menu')
    .addEventListener('click', () => {
        if (!isMobileMenuOpen) {
            document.querySelector('.js-nav-top').style.display = 'block';
            isMobileMenuOpen = true;
        } else {
            document.querySelector('.js-nav-top').style.display = 'none';
            isMobileMenuOpen = false;
        }
    })

document.querySelectorAll('.js-about-me-link')
    .forEach((link) => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 700) {    
                document.querySelector('.js-nav-top').style.display = 'none';
                isMobileMenuOpen = false;
            }
        })
    })

window.addEventListener('resize', () => {
    if (window.innerWidth > 700) {
        document.querySelector('.js-nav-top').style.display = 'block';
        isMobileMenuOpen = false;
    } else {
        document.querySelector('.js-nav-top').style.display = 'none';
    }
})
