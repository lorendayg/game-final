import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css';
import Game from './Game.js';
import Swal from 'sweetalert2';

let player1;
let player2;
let user_py1 = "";
let user_py2 = "";
let fondoActual = ""; // para recordar el último fondo usado


let personaje1 = "";
let personaje2 = "";
let turnoActual = 1; // 1 para jugador 1, 2 para jugador 2
let victoriasJugador1 = 0;
let victoriasJugador2 = 0;

const fondos = [
  "fondos/fondo1.jpg",
  "fondos/fondo2.jpg",
  "fondos/fondo3.jpg",
  "fondos/esf.png",
  "fondos/pin.png",
  "fondos/drag.png",

];



let btn_revancha = document.getElementById("btn_revancha");

const  accionesPersonaje={
    "Gohan":{
        "basico":{
            img:"Gohan/basico.png",
            msj:"¡No me rendiré!!"
        },
        "especial1":{
            img:"Gohan/especial.png",
            msj:"¡Este es el poder que heredé de mi padre!"
        },
        "semilla":{
            img:"Gohan/curar.png",
            msj:"¡No he terminado todavía!"
        },
        "ki":{
            img:"Gohan/energia.png",
            msj:"¡Vamos, necesito más energía!"

    },
    },
    "Goku":{
        "basico":{
            img:"Goku/basico.png",
            msj:"Vamos alla´!"
        },
        "especial1":{
            img:"Goku/especial.png",
            msj:"¡Kamehamehaaaaa!"
        },
        "semilla":{
            img:"Goku/curar.png",
            msj:"¡Gracias, ya me siento como nuevo!"
        },
        "ki":{
            img:"Goku/energia.png",
            msj:"¡Esto se va a poner bueno!"

    },
    },
    "Veguito":{
        "basico":{
            img:"Veguito/basico.png",
            msj:"¿Eso es todo lo que tienes?"
        },
        "especial1":{
            img:"Veguito/especial.png",
            msj:"¡Prepárate para una paliza que vas a recordar en todas tus vidas!"
        },
        "semilla":{
            img:"Veguito/curar.png",
            msj:"¡Te dije que aún no era mi fin!"
        },
        "ki":{
            img:"Veguito/energia.png",
            msj:"¡Esto apenas empiezaaaa!"

    },
    },
    "Trunks":{
        "basico":{
            img:"Trunks/basico.png",
            msj:"¡He entrenado toda mi vida para este momento!"
        },
        "especial1":{
            img:"Trunks/especial.png",
            msj:"¡No permitiré otro futuro como el mío!"
        },
        "semilla":{
            img:"Trunks/curar.png",
            msj:"¡No caeré aquí!"
        },
        "ki":{
            img:"Trunks/energia.png",
            msj:"¡Tengo que proteger este mundo!"

    },
    }
    ,
    "Gogueta":{
        "basico":{
            img:"Gogueta/basico.png",
            msj:"¡A ver si puedes seguirme el ritmo!"
        },
        "especial1":{
            img:"Gogueta/especial.png",
            msj:"¡Esto será rápido… y espectacular!"
        },
        "semilla":{
            img:"Gogueta/curar.png",
            msj:"¡Hora de ponerse serio otra vez!"
        },
        "ki":{
            img:"Gogueta/energia.png",
            msj:"¡Vamos a poner esto interesante!"

    },
    },
    "Veguetta":{
        "basico":{
            img:"Veguetta/basico.png",
            msj:"¡Recibe esto, insecto!!"
        },
        "especial1":{
            img:"Veguetta/especial.png",
            msj:"¡FINAL FLASH! ¡Desaparece, basura!"
        },
        "semilla":{
            img:"Veguetta/curacion.png",
            msj:"¡Aún no he terminado!"
        },
        "ki":{
            img:"Veguetta/energia.png",
            msj:"¡¡Yo soy el Príncipe de los Saiyajin!!"

    },
    },
    "Pikoro":{
        "basico":{
            img:"Pikoro/basico.png",
            msj:"¡No me subestimes!"
        },
        "especial1":{
            img:"Pikoro/especial.png",
            msj:"¡Cañón de rayos especiales!"
        },
        "semilla":{
            img:"Pikoro/curar.png",
            msj:"¡Todavía tengo que proteger a Gohan!"
        },
        "ki":{
            img:"Pikoro/energia.png",
            msj:"¡Necesito más poder Namekiano!"

    },
    },
    "Cell":{
        "basico":{
            img:"Cell/basico.png",
            msj:"No eres más que otro experimento fallido..."
        },
        "especial1":{
            img:"Cell/especial.png",
            msj:"¡Te mostraré el poder de la perfección!"
        },
        "semilla":{
            img:"Cell/curar.png",
            msj:"¡La perfección no puede ser derrotada!"
        },
        "ki":{
            img:"Cell/energia.png",
            msj:"¿Puedes sentirlo? ¡El poder de un dios!"       
        }
    },
    "krillin":{
        "basico":{
            img:"krillin/basico.png",
            msj:"¡Toma esto!"
        },
        "especial1":{
            img:"krillin/especial.png",
            msj:"¡Disco Destructor activado!"
        },
        "semilla":{
            img:"krillin/curar.png",
            msj:"¡Hora de levantarse otra vez!"
        },
        "ki":{
            img:"krillin/energia.png",
            msj:"¡Concentración total!"

    }
    },
    "majinbo":{
        "basico":{
            img:"majinbo/basico.png",
            msj:"¡Buu te va a aplastar!"
        },
        "especial1":{
            img:"majinbo/especial.png",
            msj:"¡Ahora eres chocolate!"
        },
        "semilla":{
            img:"majinbo/curar.png",
            msj:"¡Delicioso! Buu listo para más"
        },
        "ki":{
            img:"majinbo/energia.png",
            msj:"¡Buu está cargando energíaaa!"

    }
    },
    "freezer":{
        "basico":{
            img:"freezer/basico.png",
            msj:"¡Te haré pedazos lentamente!"
        },
        "especial1":{
            img:"freezer/especial.png",
            msj:"¡Este es tu final, insecto!"
        },
        "semilla":{
            img:"freezer/curar.png",
            msj:"¡Aún tengo asuntos pendientes!"
        },
        "ki":{
            img:"freezer/energia.png",
            msj:"¡Mi ira no tiene límites!"

    }
    },
    "bills":{
        "basico":{
            img:"bills/basico.png",
            msj:"¡Qué aburrido… pero aún así dolerá!"
        },
        "especial1":{
            img:"bills/especial.png",
            msj:"¡Desaparece ante el poder de un Dios!"
        },
        "semilla":{
            img:"bills/curar.png",
            msj:"Esto no debería hacer falta… pero bueno"
        },
        "ki":{
            img:"bills/energia.png",
            msj:"¡Aún no has visto nada!"

    }
    }
} 
const alertaAtk = (personaje,accion) => {
    let timerInterval;
    Swal.fire({
        title: accionesPersonaje[personaje][accion].msj,
        imageUrl: `./public/img/${accionesPersonaje[personaje][accion].img}`,
        imageWidth: 200,
        imageHeight: 200,
        showCancelButton: false,
        showConfirmButton: false,
        background: "none",
        html: "<b></b>",
        backdrop:`rgba(0, 4, 255, 0.56)`,
        timer: 2000,
        willClose: () => {
            clearInterval(timerInterval);
        }
    });
}
let btn_py1 = document.getElementById("btn_py1");
let btn_py2 = document.getElementById("btn_py2");


let seleccion1 = document.getElementById("seleccion_personaje1")
let seleccion2 = document.getElementById("seleccion_personaje2")/* 

console.log(seleccion1.querySelectorAll("img")); 
console.log(seleccion2.querySelectorAll("img"));  */

const cambiarSeleccion = (botones, seleccionado, color) => {
    botones.forEach(btn => {
        if (seleccionado === btn.querySelector("img").title) {
            btn.classList.remove(color);
            btn.classList.add("btn-warning");
        } else {
            btn.classList.remove("btn-warning");
            btn.classList.add(color);
        }
    });
};

seleccion1.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", (evento) => {
        cambiarSeleccion(seleccion1.querySelectorAll("button"),
            evento.target.title, "btn-danger");
        console.log("click en button", evento.target.title, "btn-danger");
        personaje1 = evento.target.title;
    });
});
seleccion2.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", (evento) => {
        cambiarSeleccion(seleccion2.querySelectorAll("button"),
            evento.target.title, "btn-primary");
        console.log("click en button", evento.target.title, "btn-primary");
        personaje2 = evento.target.title;
    });
});

const ocultar_seleccion1 = () => {
    if (player1 && personaje1 !== "") {
        document.getElementById("jugador1").classList.add("d-none");
        document.getElementById("nombre_personaje1").innerText = personaje1;
    }
};

const ocultar_seleccion2 = () => {
    if (player2 && personaje2 !== "") {
        document.getElementById("jugador2").classList.add("d-none");
        document.getElementById("nombre_personaje2").innerText = personaje2;
    }
};
const actualizarTurno = () => {
    const botonesJugador1 = [
        "btn_atk_basico1",
        "btn_atk_especial1",
        "btn_carga1",
        "btn_sem1"
    ];

    const botonesJugador2 = [
        "btn_atk_basico2",
        "btn_atk_especial2",
        "btn_carga2",
        "btn_sem2"
    ];

    // Desactiva todos
    botonesJugador1.concat(botonesJugador2).forEach(id => {
        document.getElementById(id).disabled = true;
    });

    // Activa los del jugador del turno actual
    const botonesActivos = turnoActual === 1 ? botonesJugador1 : botonesJugador2;
    botonesActivos.forEach(id => {
        document.getElementById(id).disabled = false;
    });
};
const cambiarTurno = () => {
        turnoActual = turnoActual === 1 ? 2 : 1;
        actualizarTurno();
    };
const batalla = () => {
    if (player1 && player2 && personaje1 && personaje2) {
        document.getElementById("batalla").classList.remove("d-none");
        document.getElementById("seleccion_jugadores").classList.add("d-none");
        cambiarFondo(); // cambia fondo al iniciar primera pelea
    }
    actualizarTurno();
};

btn_py1.addEventListener("click", () => {
    user_py1= document.getElementById("username_py1").value;
    if (user_py1 != "") {
        // Solo permitir click en btn_py1 / btn_py2 si ya se eligió la arena
        player1 = new Game(user_py1);
        document.getElementById("username1").innerText = user_py1;
        document.getElementById("img_personaje1").src = `./public/img/${personaje1}/base.png`;

    } else {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'El nombre del jugador 1 no puede estar vacio'
        });
    }

    if (personaje1 == "") Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'El jugador 1 debe seleccionar un personaje'
    });
    ocultar_seleccion1();
    batalla();

});
btn_py2.addEventListener("click", () => {
    user_py2  = document.getElementById("username_py2").value;
    if (user_py2 != "") {
        // Solo permitir click en btn_py1 / btn_py2 si ya se eligió la arena
        player2 = new Game(user_py2);
        document.getElementById("username2").innerText = user_py2;
        document.getElementById("img_personaje2").src = `./public/img/${personaje2}/base.png`;

    } else {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'El nombre del jugador 2 no puede estar vacio'
        });
    }

    if (personaje2 == "") Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'el jugador 2 debe seleccionar un personaje'
    });
    ocultar_seleccion2();

    batalla();
});
btn_reiniciar.addEventListener("click", () => {
    location.reload(); // ya reinicia
});

btn_revancha.addEventListener("click", () => {
    // Solo reiniciar stats y turno
    player1 = new Game(user_py1);
    player2 = new Game(user_py2);
    turnoActual = 1;
    actualizarStats(1);
    actualizarStats(2);
});
document.getElementById("btn_atk_basico1").addEventListener("click", () => {
   alertaAtk(personaje1,"basico");
    if (turnoActual !== 1) return;
    if (player1.getEnergia() < 150 || player1.getKi() < 200) {
        Swal.fire({
            icon: 'warning',
            title: '¡Sin energía o ki!',
            text: 'Tu personaje no tiene suficiente energía o ki. Considera usar "Carga ki" o "Semilla del ermitaño".'
        });
        return;
    }
    player1.atk_basico(player2);
    actualizarStats(2);
    cambiarTurno();
    actualizarStats(1);
    verificarGanador();

});

document.getElementById("btn_atk_especial1").addEventListener("click", () => {
    alertaAtk(personaje1, "especial1");
    if (turnoActual !== 1) return;
    if (player1.getEnergia() < 100 || player1.getKi() < 300) {
        Swal.fire({
            icon: 'warning',
            title: '¡Sin energía o ki!',
            text: 'Tu personaje no tiene suficiente energía o ki. Considera usar "Carga ki" o "Semilla del ermitaño".'
        });
        return;
    }
    player1.atk_especial(player2);
    actualizarStats(2);
    cambiarTurno();
    actualizarStats(1);
    verificarGanador();

});
document.getElementById("btn_carga1").addEventListener("click", () => {
    alertaAtk(personaje1,"ki");
    if (turnoActual !== 1) return;
      // Validar ki al máximo (1000)
    if (player1.getKi() >= 1000) {
        Swal.fire({
            icon: 'info',
            title: '¡Ki al máximo!',
            text: 'No puedes cargar más ki porque ya está al 100%.'
        });
        return;
    }
    player1.Ki(player2);
    actualizarStats(2);
    cambiarTurno();
    actualizarStats(1);
});
document.getElementById("btn_atk_basico2").addEventListener("click", () => {
   alertaAtk(personaje2,"basico");
    if (turnoActual !== 2) return;
    if (player2.getEnergia() < 150 || player2.getKi() < 200) {
        Swal.fire({
            icon: 'warning',
            title: '¡Sin energía o ki!',
            text: 'Tu personaje no tiene suficiente energía o ki. Considera usar "Carga ki" o "Semilla del ermitaño".'
        });
        return;
    }
    player2.atk_basico(player1);
    actualizarStats(1);
    cambiarTurno();
    actualizarStats(2);
    verificarGanador();

});

document.getElementById("btn_atk_especial2").addEventListener("click", () => {
    alertaAtk(personaje2, "especial1");
    if (turnoActual !== 2) return;
    if (player2.getEnergia() < 100 || player2.getKi() < 300) {
        Swal.fire({
            icon: 'warning',
            title: '¡Sin energía o ki!',
            text: 'Tu personaje no tiene suficiente energía o ki. Considera usar "Carga ki" o "Semilla del ermitaño".'
        });
        return;
    }
    player2.atk_especial(player1);
    actualizarStats(1);
    cambiarTurno();
    actualizarStats(2);
    verificarGanador();

});

document.getElementById("btn_carga2").addEventListener("click", () => {
    alertaAtk(personaje2,"ki");
    if (turnoActual !== 2) return;
      // Validar ki al máximo (1000)
    if (player2.getKi() >= 1000) {
        Swal.fire({
            icon: 'info',
            title: '¡Ki al máximo!',
            text: 'No puedes cargar más ki porque ya está al 100%.'
        });
        return;
    }
    player2.Ki(player1);
    actualizarStats(1);
    cambiarTurno();
    actualizarStats(2);
});

// --- SEMILLA DEL ERMITAÑO ---
document.getElementById("btn_sem1").addEventListener("click", () => {
    alertaAtk(personaje1,"semilla");
    if (turnoActual !== 1) return;
    player1.semilla();
    actualizarStats(1);
    cambiarTurno();
});

document.getElementById("btn_sem2").addEventListener("click", () => {
    alertaAtk(personaje2,"semilla");
    if (turnoActual !== 2) return;
    player2.semilla();
    actualizarStats(2);
    cambiarTurno();
});
const actualizarStats = (jugador) => {
    if (jugador === 1) {
        // Actualizar vida del jugador 1
        document.getElementById("vida1").style.width = `${player1.getVida() / 10}%`;
        document.getElementById("vida1").innerText = `${player1.getVida()}`;

        // Actualizar energía del jugador 1 (vida3)
        document.getElementById("energia1").style.width = `${player1.getEnergia() / 10}%`;
        document.getElementById("energia1").innerText = `${player1.getEnergia()}`;

        // Actualizar ki del jugador 1
        document.getElementById("ki1").style.width = `${player1.getKi() / 10}%`;
        document.getElementById("ki1").innerText = `${player1.getKi()}`;

        // Actualizar semilla del jugador 1
        const semillasRestantes = 3 - player1.getSemillasUsadas();
        document.getElementById("sem1").style.width = `${semillasRestantes * 33.33}%`;
        document.getElementById("sem1").innerText = `${semillasRestantes} restantes`;
    } else {
        // Actualizar vida del jugador 2
        document.getElementById("vida2").style.width = `${player2.getVida() / 10}%`;
        document.getElementById("vida2").innerText = `${player2.getVida()}`;

        // Actualizar energía del jugador 2 (vida4)
        document.getElementById("energia2").style.width = `${player2.getEnergia() / 10}%`;
        document.getElementById("energia2").innerText = `${player2.getEnergia()}`;

        // Actualizar ki del jugador 2
        document.getElementById("ki2").style.width = `${player2.getKi() / 10}%`;
        document.getElementById("ki2").innerText = `${player2.getKi()}`;
        // Para jugador 2
        const semillasRestantes = 3 - player2.getSemillasUsadas();
        document.getElementById("sem2").style.width = `${semillasRestantes * 33.33}%`;
        document.getElementById("sem2").innerText = `${semillasRestantes} restantes`;

    }
};
function iniciarRevancha() {
    player1 = new Game(user_py1);
    player2 = new Game(user_py2);
    turnoActual = 1;
    actualizarStats(1);
    actualizarStats(2);
    actualizarTurno();

    // 👉 Cambiar fondo al iniciar revancha
    cambiarFondo();
}


function verificarGanador() {
    if (player1.getVida() <= 0) {
        victoriasJugador2++;
        Swal.fire({
            title: `${user_py2} gana`,
            text: "¿Quieres una revancha?",
            icon: "success",
            showCancelButton: true,
            confirmButtonText: "¡Sí!",
            cancelButtonText: "No, reiniciar"
        }).then((result) => {
            if (result.isConfirmed) {
                iniciarRevancha();
            } else {
                location.reload();
            }
        });
        actualizarHistorial(); // <- actualiza marcador
    } else if (player2.getVida() <= 0) {
        victoriasJugador1++;
        Swal.fire({
            title: `${user_py1} gana`,
            text: "¿Quieres una revancha?",
            icon: "success",
            showCancelButton: true,
            confirmButtonText: "¡Sí!",
            cancelButtonText: "No, reiniciar"
        }).then((result) => {
            if (result.isConfirmed) {
                iniciarRevancha();
            } else {
                location.reload();
            }
        });
        actualizarHistorial(); // <- actualiza marcador
    }
}
function actualizarHistorial() {
    document.getElementById("victorias-p1").textContent = `${user_py1}: ${victoriasJugador1} victorias`;
    document.getElementById("victorias-p2").textContent = `${user_py2}: ${victoriasJugador2} victorias`;
}
function cambiarFondo() {
    let nuevoFondo;
    do {
        nuevoFondo = fondos[Math.floor(Math.random() * fondos.length)];
    } while (nuevoFondo === fondoActual && fondos.length > 1); // evita repetir el mismo fondo

    fondoActual = nuevoFondo; // guarda el nuevo fondo

    document.body.style.backgroundImage = `url('./public/img/${nuevoFondo}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.transition = "background-image 1s ease-in-out"; // transición suave
}








