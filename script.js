let victoriasUsuario = 0;
let victoriasMaquina = 0;

function jugar(jugada) {

    // Evita seguir jugando después de que alguien llegue a 3
    if (victoriasUsuario >= 3 || victoriasMaquina >= 3) {
        return;
    }

    // Normalización estricta
    jugada = jugada.toLowerCase();

    let azar = Math.random();
    let jugadaMaquina = "";

    if (azar < 0.33) {
        jugadaMaquina = "piedra";
    } else if (azar < 0.66) {
        jugadaMaquina = "papel";
    } else {
        jugadaMaquina = "tijera";
    }

    document.getElementById("jugadaUsuario").textContent =
        `Tu jugada: ${jugada}`;

    document.getElementById("jugadaMaquina").textContent =
        `Jugada de la máquina: ${jugadaMaquina}`;

    // Lógica para determinar el ganador
    if (jugada === jugadaMaquina) {

        document.getElementById("mensaje").textContent =
            "🤝 ¡Empate!";

    } else if (
        (jugada === "piedra" && jugadaMaquina === "tijera") ||
        (jugada === "papel" && jugadaMaquina === "piedra") ||
        (jugada === "tijera" && jugadaMaquina === "papel")
    ) {

        victoriasUsuario++;

        document.getElementById("mensaje").textContent =
            "🎉 ¡Ganaste la ronda!";

    } else {

        victoriasMaquina++;

        document.getElementById("mensaje").textContent =
            "🤖 La máquina ganó la ronda.";
    }

    // Actualizar marcador
    document.getElementById("victoriasUsuario").textContent =
        victoriasUsuario;

    document.getElementById("victoriasMaquina").textContent =
        victoriasMaquina;

    // Comprobar si terminó el torneo
    if (victoriasUsuario === 3 || victoriasMaquina === 3) {

        let campeon = victoriasUsuario === 3
            ? "🏆 ¡Ganaste el torneo!"
            : "🤖 ¡La máquina ganó el torneo!";

        document.getElementById("mensaje").textContent = campeon;
    }
}

function reiniciarJuego() {

    victoriasUsuario = 0;
    victoriasMaquina = 0;

    document.getElementById("victoriasUsuario").textContent = 0;
    document.getElementById("victoriasMaquina").textContent = 0;

    document.getElementById("mensaje").textContent =
        "Elegí una opción para comenzar";

    document.getElementById("jugadaUsuario").textContent =
        "Tu jugada: -";

    document.getElementById("jugadaMaquina").textContent =
        "Jugada de la máquina: -";
}
