const buttonMenu = document.querySelector('.mobile_navigation_header_button');

const mobileNavigation = document.querySelector('.mobile_navigation');

buttonMenu.addEventListener('click', buttonMenuClicked);

function buttonMenuClicked(){
    mobileNavigation.classList.toggle('opened')
}















