const buttonMenu = document.querySelector('.mobile-navigation-header-button');

const mobileNavigation = document.querySelector('.mobile-navigation');

buttonMenu.addEventListener('click', buttonMenuClicked);

function buttonMenuClicked(){
    mobileNavigation.classList.toggle('opened')
}















