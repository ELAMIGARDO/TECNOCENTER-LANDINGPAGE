const menuToggle = document.getElementById('mobile-menu');
const navBar = document.querySelector('.nav-bar');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navBar.classList.toggle('active');
});

function iniciarEfectoEscritura() {
    var typed = new Typed('#efecto-escritura', { 
        strings: ['productividad', 'conectividad', 'eficiencia'], 
        typeSpeed: 60, 
        backSpeed: 40, 
        backDelay: 1500, 
        loop: true, 
        smartBackspace: true 
    });
}


function iniciarEfectoEscritura() {
    var typed = new Typed('#nosotros-escritura', { 
        strings: ['productividad', 'conectividad', 'eficiencia'], 
        typeSpeed: 60, 
        backSpeed: 40, 
        backDelay: 1500, 
        loop: true, 
        smartBackspace: true 
    });
}