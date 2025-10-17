import Swal from 'sweetalert2';

class Game{
    #username;
    #vida;
    #energia;
    #ki;
    #semillasUsadas
    constructor(username){
        this.#username=username;
        this.#vida=1000;
        this.#energia=1000;
        this.#ki=1000;
        this.#semillasUsadas = 0; // Contador de semillas usadas
}
    //metodo para mostrar las estadisticas del jugador //imprime la vida de cada jugador
    mostrar_stats() {
    console.log(`nombre: ${this.#username}`);
    console.log(`vida: ${this.#vida}`);
    console.log(`energia: ${this.#energia}`);
    console.log(`ki: ${this.#ki}`);
}
    //metodo encargado de decrementar la vida del jugador
    decremento_vida(){
        //se valida que el decremento de vida sea un numero positivo mayor a cero
        this.#vida= this.#vida - 175 >= 0 ? this.#vida - 175 : 0;
        //al aplicar el decremento se muestran los stacks actualizados
        this.mostrar_stats();
    }
    decremento_vida1(){
        //se valida que el decremento de vida sea un numero positivo mayor a cero
        this.#vida= this.#vida - 180 >= 0 ? this.#vida - 180 :0;
        //al aplicar el decremento se muestran los stacks actualizados
        this.mostrar_stats();
    }
    getUsername() {
    return this.#username;
    }
    getVida() {
    return this.#vida;
    }

    getEnergia() {
    return this.#energia;
    }

    getKi() {
    return this.#ki;
    }

    getSemillasUsadas() {
    return this.#semillasUsadas;
    }

    //definir cuanto vamos a hacer de daño resta energia y ki del personaje
    //  que esta atacando y recibe como argumento un objeto correspondiente al jugador 
    // opuesto, esto para acceder al metodo decremento_Vida y reducir sus estatus
    atk_basico(player) {
        if (!player) return;
        this.#energia = this.#energia - 150 >= 0 ? this.#energia - 150 : 0;
        this.#ki = this.#ki - 200 >= 0 ? this.#ki - 200 : 0;
        player.decremento_vida();
        this.mostrar_stats();
    }

    atk_especial(player) {
        if (!player) return;
        this.#energia = this.#energia - 300 >= 0 ? this.#energia - 300 : 0;
        this.#ki = this.#ki - 400 >= 0 ? this.#ki - 400 : 0;
        player.decremento_vida1(); // si ese es el daño especial
        this.mostrar_stats();
    }

    Ki() {
        this.#ki = this.#ki + 300 <= 1000 ? this.#ki + 300 : 1000;
        this.#energia = this.#energia + 200 <= 1000 ? this.#energia + 200 : 1000;
        this.mostrar_stats();
    }
    semilla() {
    if (this.#semillasUsadas >= 3) {
        Swal.fire({
            icon: 'warning',
            title: 'Sin semillas',
            text: 'Ya has usado todas tus semillas del ermitaño.'
        });
        return;   
    }
    if (this.#vida === 1000 && this.#energia === 1000 && this.#ki === 1000) {
        Swal.fire({
            icon: 'info',
            title: 'Al 100%',
            text: 'Ya estás al 100%. No necesitas usar una semilla del ermitaño.'
        });
        return;
    }

    this.#vida = Math.min(this.#vida + 1000, 1000);
    this.#energia = Math.min(this.#energia + 1000, 1000); // Antes sumaba solo 100, eso es muy poco
    this.#ki = Math.min(this.#ki + 1000, 1000); // No se estaba regenerando el ki, lo agregamos
    this.#semillasUsadas++;
}




}
/* let player1=new Game("Goku");
let player2=new Game("Vegeta");
player1.atk_basico(player2);           
player2.atk_especial(player1);   */   
export default Game;