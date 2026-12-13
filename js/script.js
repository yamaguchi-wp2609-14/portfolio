//メニュードロワー
const navBtn = document.querySelector('#nav-button');
const drawer = document.querySelector('#drawer');
console.log(navBtn);
navBtn.addEventListener('click', () => {
    drawer.classList.toggle('is-open');
});

