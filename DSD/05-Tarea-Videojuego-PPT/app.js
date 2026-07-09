// ============================================================
//  TAREA — Videojuego: Piedra, Papel o Tijera
//  Tu código va en este archivo.
//  Leé el README.md para entender los requisitos.
// ============================================================

// ------------------------------------------------------------
//  PISTAS INICIALES (borrá los comentarios cuando termines)
// ------------------------------------------------------------

// Las opciones posibles del juego:
// const opciones = ["piedra", "papel", "tijera"];

// Función que se llama al clickear un botón (ya está en el HTML):
// jugar("piedra") / jugar("papel") / jugar("tijera")

// Para mostrar algo en pantalla:
// document.getElementById("resultado").textContent = "texto";

// Para actualizar el puntaje del jugador:
// document.getElementById("puntajeJugador").textContent = número;

// Los emojis para mostrar la elección:
// 🪨 → piedra | 📄 → papel | ✂️ → tijera

// ------------------------------------------------------------
//  TU CÓDIGO EMPIEZA AQUÍ
// ------------------------------------------------------------

// Opciones del juego
const opciones = ["piedra", "papel", "tijera"];

// Estado del marcador
let puntajeJugador = 0;
let puntajePC = 0;
let puntajeEmpate = 0;

// Emojis
const emojis = {
  piedra: "🪨",
  papel: "📄",
  tijera: "✂️",
};

// Función principal
function jugar(eleccionJugador) {
  // Elección aleatoria de la computadora
  const eleccionPC = opciones[Math.floor(Math.random() * opciones.length)];

  // Mostrar elecciones
  document.getElementById("eleccionJugador").textContent =
  emojis[eleccionJugador];
  document.getElementById("eleccionPC").textContent =
  emojis[eleccionPC];

  // Lógica del juego
    if (eleccionJugador === eleccionPC) {
    resultado = "Empate";
    puntajeEmpate++;
    
  } else if (
    (eleccionJugador === "piedra" && eleccionPC === "tijera") ||
    (eleccionJugador === "papel" && eleccionPC === "piedra") ||
    (eleccionJugador === "tijera" && eleccionPC === "papel")
  ) {
    resultado = "Ganaste";
    puntajeJugador++;
  } else {
    resultado = "Perdiste";
    puntajePC++;
  }

  // Mostrar resultado
  document.getElementById("resultado").textContent = resultado;

  // Actualizar marcador
  document.getElementById("puntajeJugador").textContent = puntajeJugador;
  document.getElementById("puntajePC").textContent = puntajePC;
  document.getElementById("puntajeEmpate").textContent = puntajeEmpate;
}

// Reiniciar marcador
function reiniciar() {
  puntajeJugador = 0;
  puntajePC = 0;
  puntajeEmpate = 0;

  // Reset marcador visual
  document.getElementById("puntajeJugador").textContent = 0;
  document.getElementById("puntajePC").textContent = 0;
  document.getElementById("puntajeEmpate").textContent = 0;

  // Reset elecciones
  document.getElementById("eleccionJugador").textContent = "❓";
  document.getElementById("eleccionPC").textContent = "❓";

  // Reset mensaje
  document.getElementById("resultado").textContent = "";
}