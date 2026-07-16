// show menu
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
// Menu show

// menu hidden
// validate if constants exits
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu')
  })
if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu')
  })
}
}

// remove menu mobile

// scroll sections active link

// change background header
function scrollHeader () {
  const header = document.getElementById ('header');

  if (this.scrollY >= 80) header.classList.add ('scroll-header');
  else header.classList.remove ('scroll-header');
}

window.addEventListener ('scroll', scrollHeader);

// show scroll up
function scroll () {
  const scrollUp = document.getElementById ('scroll-up');

  if (this.scrollY >= 350) scrollUp.classList.add ('show-scroll');
  else scrollUp.classList.remove ('show-scroll');
}

window.addEventListener ('scroll', scroll);

// about tabs
const tabs = document.querySelectorAll ('[data-target]'),
  tabContents = document.querySelectorAll ('[data-content]');

tabs.forEach (tab => {
  tab.addEventListener ('click', () => {
    const target = document.querySelector (tab.dataset.target);

    tabContents.forEach (tabContent => {
      tabContent.classList.remove ('tab__active');
    });

    target.classList.add ('tab__active');

    tabs.forEach (tab => {
      tab.classList.remove ('tab__active');
    });

    tab.classList.add ('tab__active');
  });
});