window.cambiarFondoAleatorio = function() {
    const fondosDBZ = [
        './public/img/fondos/fondo1.jpg',
        '/dist/public/img/fondos/fondo.png',
        '/dist/public/img/fondos/fondo4.png',
        '/dist/public/img/fondos/drag.png',
        '/dist/public/img/fondos/esf.png',
        '/dist/public/img/fondos/pin.png',
        '/dist/public/img/fondos/titu.png',
    ];
    
    const fondoAleatorio = fondosDBZ[Math.floor(Math.random() * fondosDBZ.length)];
    const body = document.body;
    
    if (body) {
        body.style.transition = 'opacity 0.3s ease';
        body.style.opacity = '0';
        
        setTimeout(() => {
            body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('${fondoAleatorio}')`;
            body.style.backgroundSize = 'cover';
            body.style.backgroundPosition = 'center';
            body.style.backgroundRepeat = 'no-repeat';
            body.style.backgroundAttachment = 'fixed';
            body.style.opacity = '1';
        }, 300);
    }
};

window.cambiarFondoAleatorio();
