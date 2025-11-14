//inicio del juego
const app = () => {
    juego = Object.create(MecanicaJuego);
    juego.iniciarJuego();
    juego.looperDeJuego();
}



//Definición de objetos y funciones

//Objeto Tablero
const Tablero = {
    filas: 10,
    columnas: 10,
    tablero: [],

    crearTablero: function() {
        this.tablero = [];
        for(let i = 0; i < this.filas; i++) {
            const fila = [];
            for(let j = 0; j < this.columnas; j++) {
                fila.push('A'); // 'A' de 'Agua'
            }
            this.tablero.push(fila);
        }
        return this.tablero;
    },

    dibujarTablero: function() {
        console.table(this.tablero);
    },

    getTablero: function() {
        return this.tablero;
    }

}

//Objeto PortaAviones
const PortaAviones = {
    tamaño: 5,
    orientación: '', 
    posición: { fila: 0, columna: 0 },
    dibujo: 'P',
    dibujoCompleto: ['P', 'P', 'P', 'P', 'P'],
    nombre: 'PortaAviones'
}
//Objeto Acorazado
const Acorazado = {
    tamaño: 4,
    orientación: '', 
    posición: { fila: 0, columna: 0 },
    dibujo: 'AC',
    dibujoCompleto: ['AC', 'AC', 'AC', 'AC'],
    nombre: 'Acorazado'
}

//Objeto Crucero
const Crucero = {
    tamaño: 3,
    orientación: '', 
    posición: { fila: 0, columna: 0 },
    dibujo: 'C',
    dibujoCompleto: ['C', 'C', 'C'],
    nombre: 'Crucero'
}

//Objeto Submarino
const Submarino = {
    tamaño: 3,
    orientación: '',
    posición: { fila: 0, columna: 0 },
    dibujo: 'S',
    dibujoCompleto: ['S', 'S', 'S'],
    nombre: 'Submarino'
}

//Objeto Destructor
const Destructor = {
    tamaño: 2,
    orientación: '', 
    posición: { fila: 0, columna: 0 },
    dibujo: 'D',
    dibujoCompleto: ['D', 'D'],
    nombre: 'Destructor'
}

//Objeto BarcoFactory
const BarcoFactory = {
    PortaAviones: null,
    Acorazado: null,
    Crucero: null,
    Submarino: null,
    Destructor: null,
    hayBarcos: true,

    generarBarcos: function() {
        // Crear instancias de cada tipo de barco
        this.PortaAvion = this.crearBarco('PortaAviones');
        this.Acorazado = this.crearBarco('Acorazado');
        this.Crucero = this.crearBarco('Crucero');
        this.Submarino = this.crearBarco('Submarino');
        this.Destructor = this.crearBarco('Destructor');
    },

    crearBarco: function(tipo) {
        switch(tipo) { 
            case 'PortaAviones':
                return Object.create(PortaAviones);
            case 'Acorazado':
                return Object.create(Acorazado);
            case 'Crucero':
                return Object.create(Crucero);
            case 'Submarino':
                return Object.create(Submarino);
            case 'Destructor':
                return Object.create(Destructor);
            default:
                throw new Error('Tipo de barco desconocido');
        }
    },

    asignarOrientación: function(barco) {
        // 0 para horizontal, 1 para vertical
        let orientacion = Math.floor(Math.random() * 2);
        if (orientacion === 0) {
            barco.orientación = 'horizontal';
        } else {
            barco.orientación = 'vertical';
        }
    },

    asignarFila: function(barco) {
        // Ajustar el rango máximo según la orientación y tamaño del barco
        let maxFila = barco.orientación === 'horizontal' ? 10 : 10 - barco.tamaño + 1;
        let fila = Math.floor(Math.random() * maxFila);
        barco.posición.fila = fila;
    },
    
    asignarColumna: function(barco) {
        // Ajustar el rango máximo según la orientación y tamaño del barco
        let maxColumna = barco.orientación === 'vertical' ? 10 : 10 - barco.tamaño + 1;
        let columna = Math.floor(Math.random() * maxColumna);
        barco.posición.columna = columna;
    },

    validarDibujarPosicion: function(celda) {
        if(celda !== 'A') {
            console.log("Error: No se puede colocar el barco aquí, ya que se superpone con otro barco. " + celda);
            return false;
        }
        return true;
    },

    borrarDibujoBarco: function(barco, tablero, dibujoABorrar) {
        for (let i = 0; i < barco.tamaño; i++) {   
            if(barco.dibujo === dibujoABorrar){
                tablero[barco.posición.fila][barco.posición.columna + i] = 'A';
            } 
        }
    },

    dibujarBarcoHorizontal: function(barco, tablero) {
        // Dibujar barco horizontalmente
        this.asignarFila(barco);
        this.asignarColumna(barco);
        let celda = 'A';

        for (let i = 0; i < barco.tamaño; i++) {
            celda = tablero[barco.posición.fila][barco.posición.columna + i];
            if(!this.validarDibujarPosicion(celda)) {
                this.borrarDibujoBarco(barco, tablero, barco.dibujo);
                this.dibujarBarcoHorizontal(barco, tablero);
                return;
            }
            tablero[barco.posición.fila][barco.posición.columna + i] = barco.dibujo;
        } 
    },

    dibujarBarcoVertical: function(barco, tablero) {
        // Dibujar barco verticalmente
        this.asignarFila(barco);
        this.asignarColumna(barco);
        let celda = 'A';
        for (let i = 0; i < barco.tamaño; i++) {
            celda = tablero[barco.posición.fila + i][barco.posición.columna];
            if(!this.validarDibujarPosicion(celda)) {
                this.borrarDibujoBarco(barco, tablero, barco.dibujo);
                this.dibujarBarcoVertical(barco, tablero);
                return;
            }
            tablero[barco.posición.fila + i][barco.posición.columna] = barco.dibujo;
        }
    },

    dibujarBarco: function(barco, tablero) {
        // Dibujar barco en el tablero
        this.asignarOrientación(barco);

        if (barco.orientación === 'horizontal') {
            this.dibujarBarcoHorizontal(barco, tablero);
            return;
        } 
        
        this.dibujarBarcoVertical(barco, tablero);
        return;
    },

    dibujarBarcosEnTablero: function(tablero) {
        // Dibujar todos los barcos en el tablero
        this.dibujarBarco(this.PortaAvion, tablero);
        this.dibujarBarco(this.Acorazado, tablero);
        this.dibujarBarco(this.Crucero, tablero);
        this.dibujarBarco(this.Submarino, tablero);
        this.dibujarBarco(this.Destructor, tablero);
    }
}

//Objeto Jugador
const Jugador = {
    nombre: 'Máquina',
    barcos: null,
    tableroJuego: null,

    generarTableroJuego: function() {
        this.tableroJuego = Object.create(Tablero);
        this.tableroJuego.crearTablero();
    },

    asignarBarcos: function(barcos) {
        this.barcos = [];
        this.barcos.push(barcos.Acorazado);
        this.barcos.push(barcos.Destructor);
        this.barcos.push(barcos.PortaAvion);
        this.barcos.push(barcos.Submarino);
        this.barcos.push(barcos.Crucero);
    },
    
    pedirNombre: function() {
        let nombreIngresado = prompt("Por favor, ingresa tu nombre:");
        this.nombre = nombreIngresado ? nombreIngresado : "Jugador Anónimo";
    },

    getTableroJuego: function() {
        return this.tableroJuego;
    },

    atacar: function() { 
        let ataqueFila = parseInt(prompt(this.nombre + ", ingresa la fila que deseas atacar (0-9):"));
        console.log("Fila atacada: " + ataqueFila);
        let ataqueColumna = parseInt(prompt(this.nombre + ", ingresa la columna que deseas atacar (0-9):"));
        console.log("Columna atacada: " + ataqueColumna);
        return { fila: ataqueFila, columna: ataqueColumna};
    }
}

//Bases del juego
const MecanicaJuego = {
    testing: false,
    jugdorPrincipal: null,
    jugadorMaquina: null,
    tableroJugadorPrincipal: null,
    tablerojugadorMaquina: null,
    BarcosJugadorPrincipal: null,
    BarcosjugadorMaquina: null,
    logDelJuego: [],

    iniciarJuego: function(testing) { 
        this.testing = confirm("¿Deseas visualizar los tableros para testing?");    //valido si es testing para desactivar tablero de máquina

        // Configuración del jugador principal
        this.jugadorPrincipal = Object.create(Jugador);
        this.jugadorPrincipal.pedirNombre();
        
        setTimeout(()=>{
            this.jugadorPrincipal.generarTableroJuego();
            console.log("¡Bienvenido a Batalla Naval!");
            console.log("¡Bienvenido, " + this.jugadorPrincipal.nombre + "!");

            this.tableroJugadorPrincipal = this.jugadorPrincipal.getTableroJuego();
            this.barcosJugadorPrincipal = Object.create(BarcoFactory);

            this.barcosJugadorPrincipal.generarBarcos();
            this.barcosJugadorPrincipal.dibujarBarcosEnTablero(this.tableroJugadorPrincipal.getTablero());
            this.jugadorPrincipal.asignarBarcos(this.barcosJugadorPrincipal);

            // Configuración del jugador máquina
            this.jugadorMaquina = Object.create(Jugador);
            this.jugadorMaquina.generarTableroJuego();

            this.tablerojugadorMaquina = this.jugadorMaquina.getTableroJuego();
            this.barcosjugadorMaquina = Object.create(BarcoFactory);

            this.barcosjugadorMaquina.generarBarcos();
            this.barcosjugadorMaquina.dibujarBarcosEnTablero(this.tablerojugadorMaquina.getTablero());
            this.jugadorMaquina.asignarBarcos(this.barcosjugadorMaquina);
            
            this.dibujarTableroJuego();
        },1000);

    },

    looperDeJuego: function() {
        const idSetInterval = setInterval(() => {
            let juegoTerminado = false;
            let turnoJugadorPrincipal = true;

            while(!juegoTerminado){
                if(turnoJugadorPrincipal){
                    this.ataqueJugador(this.jugadorPrincipal, this.tablerojugadorMaquina)
                    turnoJugadorPrincipal = false;
                    this.actualizarTableroJuego();
                    juegoTerminado = this.finDeJuego(this.jugadorPrincipal, this.jugadorMaquina);
                    continue; 
                }     
                this.ataqueJugador(this.jugadorMaquina, this.tableroJugadorPrincipal)
                turnoJugadorPrincipal = true;
                this.actualizarTableroJuego();

                juegoTerminado = this.finDeJuego(this.jugadorMaquina, this.jugadorPrincipal);
            }

            alert(this.logDelJuego[this.logDelJuego.length - 1].mensaje);

            clearInterval(idSetInterval);
        }, 2000);

        sendResponse({ ok: true }); //corrección al error '.runtime.sendMessage'
    },

    dibujarTableroJuego: function(){
        console.log("Tablero de " + this.jugadorPrincipal.nombre + ":");
        this.tableroJugadorPrincipal.dibujarTablero();
        
        if(this.testing){
            console.log("Tablero de la Máquina:");
            this.tablerojugadorMaquina.dibujarTablero();
        }

        this.imprimirLogDelJuego();
    },

    actualizarTableroJuego: function() {
        // Lógica para actualizar el estado del juego después de un ataque exitoso
        console.clear();
        this.dibujarTableroJuego();
    },

    ataqueJugador: function(jugador, tableroAtacado) {
        // Lógica de ataque para la máquina (jugador automático)
        let coordenadasAtaque = {};
        if(jugador.nombre === "Máquina"){
            let ataqueFila = Math.floor(Math.random() * 10);
            let ataqueColumna = Math.floor(Math.random() * 10);
            coordenadasAtaque = { fila: ataqueFila, columna: ataqueColumna };

            if(this.validarColision(tableroAtacado, coordenadasAtaque, this.jugadorMaquina)){
                return true;
            }

            return false;
        }
    
        // Lógica de ataque para el jugador principal
        coordenadasAtaque = jugador.atacar();
        if(this.validarColision(tableroAtacado, coordenadasAtaque, this.jugadorPrincipal)){
            return true;
        }

        return false;
    },

    imprimirLogDelJuego: function() {
        console.group("Log del Juego:")
        for(let i=0; i < this.logDelJuego.length; i++) {
            let entradaLog = this.logDelJuego[i];
            
            switch(entradaLog.tipo) {
                case 'info':
                    console.info(entradaLog.tipo.toUpperCase() + ": " + entradaLog.mensaje);
                    break;
                case 'warning':
                    console.warn(entradaLog.tipo.toUpperCase() + ": " + entradaLog.mensaje);
                    break;
                case 'error':
                    console.error(entradaLog.tipo.toUpperCase() + ": " + entradaLog.mensaje);
                    break;
                default:
                    console.log(entradaLog.mensaje);
            }
        }
        console.groupEnd();
    },

    agregarMensajeAlLog: function(tipo, mensaje) {
        let logMensaje = {tipo: tipo, mensaje: mensaje}; 
        this.logDelJuego.push(logMensaje);
    },

    validarColision: function(tableroAtacado, coordenadasAtaque, jugador) {
        // Lógica para validar colisiones
        let validacionColision = false;

        if(isNaN(coordenadasAtaque.fila) || isNaN(coordenadasAtaque.columna)){
            this.agregarMensajeAlLog('error', 'Coordenadas inválidas. Por favor ingresá números entre 0 y 9.');
            return validacionColision;
        }

        if(coordenadasAtaque.fila < 0 || coordenadasAtaque.fila > 9){
            this.agregarMensajeAlLog('error', 'Fila inválida. Por favor ingresá un número entre 0 y 9.');
            return validacionColision;
        }
            
        if(coordenadasAtaque.columna < 0 || coordenadasAtaque.columna > 9){
            this.agregarMensajeAlLog('error', 'Columna inválida. Por favor ingresá un número entre 0 y 9.');
            return validacionColision;
        }

        this.agregarMensajeAlLog('info', "Jugador: " + jugador.nombre + " Atacando la posición: Fila " + coordenadasAtaque.fila + ", Columna " + coordenadasAtaque.columna);
        let celdaAtacada = tableroAtacado.getTablero()[coordenadasAtaque.fila][coordenadasAtaque.columna];

        if(celdaAtacada === 'A'){
            this.agregarMensajeAlLog('warning', "Jugador: " + jugador.nombre + " ¡Agua! No has acertado a ningún objetivo.");
            tableroAtacado.getTablero()[coordenadasAtaque.fila][coordenadasAtaque.columna] = 'X'; // Marca de agua
            return validacionColision;
        }
        
        if(celdaAtacada === 'X' || celdaAtacada === '*'){
            this.agregarMensajeAlLog('warning', "Jugador: " + jugador.nombre + " Ya has atacado la posición. Intenta de nuevo.");
            return validacionColision;
        }

        if(celdaAtacada !== 'A'){
            this.agregarMensajeAlLog('warning', "Jugador: " + jugador.nombre + " ¡Has acertado un objetivo!");
            tableroAtacado.getTablero()[coordenadasAtaque.fila][coordenadasAtaque.columna] = '*'; // Marca de acierto
            this.eliminarParteDeBarco(celdaAtacada, jugador);
            validacionColision = true;
        }

        return validacionColision;
    }, 

    eliminarParteDeBarco: function(celdaAtacada, jugador) {
        //verifica que la celda atacada coincida con un dibujo de barco

        for(let i=0; i < jugador.barcos.length; i++){
            let barco = jugador.barcos[i];

            if(barco.dibujo === celdaAtacada){
                barco.dibujoCompleto.pop();
                let barcoDestruido = this.verificarEstructuraDeBarco(barco);
                if(barcoDestruido){
                    this.agregarMensajeAlLog("warning", "Jugador " + jugador.nombre + " ¡Destruyo un " + barco.nombre + "!");
                    break;
                }
                break;
            }
        }
    },

    verificarEstructuraDeBarco: function(barco) {
        return (barco.dibujoCompleto.length === 0);
    },
    
    finDeJuego: function(jugador, jugadorRival){ 
        let finDelJuego = false;
        finDelJuego = this.verificarFlota(jugadorRival.barcos);
        
        if(finDelJuego){
            this.agregarMensajeAlLog("warning", "¡FIN DEL JUEGO! GANO EL JUGADOR " + jugador.nombre);
        }

        return finDelJuego;
    },

    verificarFlota(barcos){
        const cantidadTotalFlota = 5;
        let contadorBajas = 0;
        for(let i=0; i < barcos.length; i++){
            let barco = barcos[i];
            if(barco.dibujoCompleto.length === 0){
                contadorBajas += 1;
            }
        }

        return (contadorBajas === cantidadTotalFlota);
    },

    detenerJuego: function(segundos) {
        // Función para pausar el juego por un número determinado de segundos
        const fin = Date.now() + segundos * 1000;
        while (Date.now() < fin) {}
    }

}


//Para iniciar automaticamente sin onclick
// app();