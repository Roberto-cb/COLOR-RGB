/* === 1. REFERENCIAS AL DOM === */
// Capturamos los elementos input (los sliders) por su ID
const inputRojo = document.getElementById('rojo');
const inputVerde = document.getElementById('verde');
const inputAzul = document.getElementById('azul');

// Capturamos los párrafos <p> donde mostraremos el valor numérico
const textoRojo = document.getElementById('texto-rojo');
const textoVerde = document.getElementById('texto-verde');
const textoAzul = document.getElementById('texto-azul');

/* === 2. ESTADO INICIAL === */
// Extraemos el valor inicial (atributo 'value' del HTML) para guardarlo en variables
let rojo = inputRojo.value;
let verde = inputVerde.value;
let azul = inputAzul.value;

// Mostramos esos valores iniciales en los párrafos apenas carga la página
textoRojo.innerText = rojo;
textoVerde.innerText = verde;
textoAzul.innerText = azul;

/* === 3. FUNCIONES DE LÓGICA === */
/**
 * Actualiza el color de fondo del body
 * @param {string} rojo, verde, azul - Valores numéricos del 0 al 255
 */
function actualizarColor(rojo, verde, azul) {
    // Creamos la cadena de texto con formato CSS: "rgb(23, 41, 56)"
    const colorRGB = `rgb(${rojo}, ${verde}, ${azul})`;
    // Accedemos al objeto body y cambiamos su propiedad de estilo
    document.body.style.backgroundColor = colorRGB;
}

// Llamada inicial para que el fondo coincida con los sliders al abrir la web
actualizarColor(rojo, verde, azul);

/* === 4. ESCUCHADORES DE EVENTOS (EventListeners) === */

// Evento para el Rojo
inputRojo.addEventListener('change', (e) => {
   rojo = e.target.value;        // Obtenemos el nuevo valor del slider que cambió
   textoRojo.innerText = rojo;   // Lo escribimos en el párrafo correspondiente
   actualizarColor(rojo, verde, azul); // Actualizamos el fondo con los 3 valores actuales
});

// Evento para el Verde
inputVerde.addEventListener('change', (e) => {
    verde = e.target.value;
    textoVerde.innerText = verde;
    actualizarColor(rojo, verde, azul);
});

// Evento para el Azul
inputAzul.addEventListener('change', (e) => {
    azul = e.target.value;
    textoAzul.innerText = azul;
    actualizarColor(rojo, verde, azul);
});