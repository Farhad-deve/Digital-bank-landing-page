const menuOpener = document.querySelector('.hamburger');

const sideBar = document.querySelector('.sidebar');

const heroImg = document.querySelector('.hero-img');

const closeBtn = document.querySelector('.close-btn');

menuOpener.onclick = () => {
    sideBar.classList.add('open');
    heroImg.classList.add('s-z-index-1');
    menuOpener.style.display = 'none';
    closeBtn.style.display = 'inline-block';
};

closeBtn.onclick = () => {
    sideBar.classList.remove('open');
    heroImg.classList.remove('s-z-index-1');
    menuOpener.style.display = 'inline-block';
    closeBtn.style.display = 'none';
};

