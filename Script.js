// Datos de las 54 cartas de la Lotería Mexicana con URLs de imágenes
const cartasLoteria = [
    { id: 1, nombre: "El Gallo", imagen: "Image/1.jpg" },
    { id: 2, nombre: "El Diablito", imagen: "Image/2.jpg" },
    { id: 3, nombre: "La Dama", imagen: "Image/3.jpg" },
    { id: 4, nombre: "El Catrín", imagen: "Image/4.jpg" },
    { id: 5, nombre: "El Paraguas", imagen: "Image/5.jpg" },
    { id: 6, nombre: "La Sirena", imagen: "Image/6.jpg" },
    { id: 7, nombre: "La Escalera", imagen: "Image/7.jpg" },
    { id: 8, nombre: "La Botella", imagen: "Image/8.jpg" },
    { id: 9, nombre: "El Barril", imagen: "Image/9.jpg" },
    { id: 10, nombre: "El Árbol", imagen: "Image/10.jpg" },
    { id: 11, nombre: "El Melón", imagen: "Image/11.jpg" },
    { id: 12, nombre: "El Valiente", imagen: "Image/12.jpg" },
    { id: 13, nombre: "El Gorrito", imagen: "Image/13.jpg" },
    { id: 14, nombre: "La Muerte", imagen: "Image/14.jpg" },
    { id: 15, nombre: "La Pera", imagen: "Image/15.jpg" },
    { id: 16, nombre: "La Bandera", imagen: "Image/16.jpg" },
    { id: 17, nombre: "El Bandolón", imagen: "Image/17.jpg" },
    { id: 18, nombre: "El Violoncello", imagen: "Image/18.jpg" },
    { id: 19, nombre: "La Garza", imagen: "Image/19.jpg" },
    { id: 20, nombre: "El Pájaro", imagen: "Image/20.jpg" },
    { id: 21, nombre: "La Mano", imagen: "Image/21.jpg" },
    { id: 22, nombre: "La Bota", imagen: "Image/22.jpg" },
    { id: 23, nombre: "La Luna", imagen: "Image/23.jpg" },
    { id: 24, nombre: "El Cotorro", imagen: "Image/24.jpg" },
    { id: 25, nombre: "El Borracho", imagen: "Image/25.jpg" },
    { id: 26, nombre: "El Negrito", imagen: "Image/26.jpg" },
    { id: 27, nombre: "El Corazón", imagen: "Image/27.jpg" },
    { id: 28, nombre: "La Sandía", imagen: "Image/28.jpg" },
    { id: 29, nombre: "El Tambor", imagen: "Image/29.jpg" },
    { id: 30, nombre: "El Camarón", imagen: "Image/30.jpg" },
    { id: 31, nombre: "Las Jaras", imagen: "Image/31.jpg" },
    { id: 32, nombre: "El Músico", imagen: "Image/32.jpg" },
    { id: 33, nombre: "La Araña", imagen: "Image/33.jpg" },
    { id: 34, nombre: "El Soldado", imagen: "Image/34.jpg" },
    { id: 35, nombre: "La Estrella", imagen: "Image/35.jpg" },
    { id: 36, nombre: "El Cazo", imagen: "Image/36.jpg" },
    { id: 37, nombre: "El Mundo", imagen: "Image/37.jpg" },
    { id: 38, nombre: "El Apache", imagen: "Image/38.jpg" },
    { id: 39, nombre: "El Nopal", imagen: "Image/39.jpg" },
    { id: 40, nombre: "El Alacrán", imagen: "Image/40.jpg" },
    { id: 41, nombre: "La Rosa", imagen: "Image/41.jpg" },
    { id: 42, nombre: "La Calavera", imagen: "Image/42.jpg" },
    { id: 43, nombre: "La Campana", imagen: "Image/43.jpg" },
    { id: 44, nombre: "El Cantarito", imagen: "Image/44.jpg" },
    { id: 45, nombre: "El Venado", imagen: "Image/45.jpg" },
    { id: 46, nombre: "El Sol", imagen: "Image/46.jpg" },
    { id: 47, nombre: "La Corona", imagen: "Image/47.jpg" },
    { id: 48, nombre: "La Chalupa", imagen: "Image/48.jpg" },
    { id: 49, nombre: "El Pino", imagen: "Image/49.jpg" },
    { id: 50, nombre: "El Pescado", imagen: "Image/50.jpg" },
    { id: 51, nombre: "La Palma", imagen: "Image/51.jpg" },
    { id: 52, nombre: "La Maceta", imagen: "Image/52.jpg" },
    { id: 53, nombre: "El Arpa", imagen: "Image/53.jpg" },
    { id: 54, nombre: "La Rana", imagen: "Image/54.jpg" }

];

// Variables globales
let cartasDisponibles = [...cartasLoteria];
let cartasMostradas = [];
let historialCartas = [];
let intervalo;
let tiempoRestante = 0;
let intervaloActual = 10; // en segundos
let juegoActivo = false;
let speechSynthesis = window.speechSynthesis;
let vocesDisponibles = [];
let vozSeleccionada = null;
let theme = true;

// Elementos del DOM
const elementos = {
    currentCard: document.getElementById('current-card'),
    cardName: document.getElementById('card-name'),
    historyCards: document.getElementById('history-cards'),
    startBtn: document.getElementById('start-btn'),
    nextBtn: document.getElementById('next-btn'),
    resetBtn: document.getElementById('reset-btn'),
    timer: document.getElementById('timer'),
    intervalSlider: document.getElementById('interval-slider'),
    intervalValue: document.getElementById('interval-value'),
    remainingCards: document.getElementById('remaining-cards'),
    shownCards: document.getElementById('shown-cards'),
    gameMode: document.getElementById('game-mode'),
    voiceToggle: document.getElementById('voice-toggle'),
    voiceSelect: document.getElementById('voice-select'),
    testVoiceBtn: document.getElementById('test-voice-btn'),
    voiceNotification: document.getElementById('voice-notification'),
    notificationText: document.getElementById('notification-text'),
    themeToggle: document.getElementById('theme-toggle')
};

// Inicialización
function init() {
    cargarVoces();
    actualizarEstadisticas();
    configurarEventListeners();

    // Configurar Speech Synthesis
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = cargarVoces;
    }
}

function themeCh() {

    if (theme === true) {

        theme = false

    } else {

        theme = true
    }

}

// Cargar voces disponibles
function cargarVoces() {
    vocesDisponibles = speechSynthesis.getVoices();
    elementos.voiceSelect.innerHTML = '<option value="">Voz predeterminada</option>';

    // Filtrar voces en español
    const vocesEspanol = vocesDisponibles.filter(voz =>
        voz.lang.startsWith('es') ||
        voz.name.toLowerCase().includes('spanish') ||
        voz.name.toLowerCase().includes('español')
    );

    vocesEspanol.forEach((voz, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `${voz.name} (${voz.lang})`;
        elementos.voiceSelect.appendChild(option);
    });
}

// Configurar event listeners
function configurarEventListeners() {
    // Botón Iniciar
    elementos.startBtn.addEventListener('click', toggleJuego);

    // Botón Siguiente
    elementos.nextBtn.addEventListener('click', mostrarCartaAleatoria);

    // Botón Reiniciar
    elementos.resetBtn.addEventListener('click', reiniciarJuego);

    // Slider de intervalo
    elementos.intervalSlider.addEventListener('input', function() {
        intervaloActual = parseInt(this.value);
        elementos.intervalValue.textContent = intervaloActual;

        if (juegoActivo) {
            clearInterval(intervalo);
            iniciarIntervalo();
        }
    });

    // Selector de voz
    elementos.voiceSelect.addEventListener('change', function() {
        const index = parseInt(this.value);
        vozSeleccionada = isNaN(index) ? null : vocesDisponibles[index];
    });

    // Botón probar voz
    elementos.testVoiceBtn.addEventListener('click', probarVoz);

    elementos.themeToggle.addEventListener('click', themeCh);
}

// Alternar inicio/detener del juego
function toggleJuego() {
    if (!juegoActivo) {
        iniciarJuego();
    } else {
        detenerJuego();
    }
}

// Iniciar juego
function iniciarJuego() {
    if (cartasDisponibles.length === 0) {
        alert('¡Todas las cartas han sido mostradas! Reinicia el juego para comenzar de nuevo.');
        return;
    }

    juegoActivo = true;
    elementos.startBtn.innerHTML = '<i class="fas fa-pause"></i> Pausar';
    elementos.startBtn.classList.remove('btn-primary');
    elementos.startBtn.classList.add('btn-warning');
    elementos.nextBtn.disabled = false;
    elementos.gameMode.textContent = 'Automático';

    iniciarIntervalo();
    mostrarCartaAleatoria();
}

// Detener juego
function detenerJuego() {
    juegoActivo = false;
    elementos.startBtn.innerHTML = '<i class="fas fa-play"></i> Continuar';
    elementos.startBtn.classList.remove('btn-warning');
    elementos.startBtn.classList.add('btn-primary');
    elementos.gameMode.textContent = 'Pausado';

    clearInterval(intervalo);
    clearInterval(window.timerInterval);
}

// Reiniciar juego
function reiniciarJuego() {
    detenerJuego();

    cartasDisponibles = [...cartasLoteria];
    cartasMostradas = [];
    historialCartas = [];

    // Limpiar display
    elementos.currentCard.innerHTML = `
        <div class="card-placeholder">
            <i class="fas fa-question-circle"></i>
            <p>Presiona "Iniciar" para comenzar</p>
        </div>
    `;
    elementos.cardName.textContent = '-';

    // Limpiar historial
    elementos.historyCards.innerHTML = `
        <div class="history-placeholder">
            <p>Aquí aparecerán las últimas 3 cartas</p>
        </div>
    `;

    // Actualizar botones
    elementos.startBtn.innerHTML = '<i class="fas fa-play"></i> Iniciar';
    elementos.nextBtn.disabled = true;
    elementos.gameMode.textContent = 'Manual';

    // Reiniciar timer
    elementos.timer.textContent = '00:00';

    // Actualizar estadísticas
    actualizarEstadisticas();
}

// Iniciar intervalo automático
function iniciarIntervalo() {
    // Limpiar intervalo previo si existe
    clearInterval(intervalo);

    // Configurar nuevo intervalo
    intervalo = setInterval(() => {
        if (cartasDisponibles.length > 0) {
            mostrarCartaAleatoria();
        } else {
            detenerJuego();
            hablar('¡Todas las cartas han sido mostradas!');
        }
    }, intervaloActual * 1000);

    // Iniciar cuenta regresiva visual
    iniciarCuentaRegresiva();
}

// Iniciar cuenta regresiva visual
function iniciarCuentaRegresiva() {
    tiempoRestante = intervaloActual;
    actualizarTimer();

    clearInterval(window.timerInterval);
    window.timerInterval = setInterval(() => {
        tiempoRestante--;
        actualizarTimer();

        if (tiempoRestante <= 0) {
            tiempoRestante = intervaloActual;
        }
    }, 1000);
}

// Actualizar display del timer
function actualizarTimer() {
    const minutos = Math.floor(tiempoRestante / 60);
    const segundos = tiempoRestante % 60;
    elementos.timer.textContent = `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
}

// Mostrar una carta aleatoria
function mostrarCartaAleatoria() {
    if (cartasDisponibles.length === 0) {
        detenerJuego();
        return;
    }

    // Seleccionar carta aleatoria
    const indiceAleatorio = Math.floor(Math.random() * cartasDisponibles.length);
    const carta = cartasDisponibles[indiceAleatorio];

    // Remover de disponibles
    cartasDisponibles.splice(indiceAleatorio, 1);

    // Mostrar la carta
    mostrarNuevaCarta(carta);

    //  JLCM

}

// Mostrar nueva carta en la interfaz
function mostrarNuevaCarta(carta) {
    // Agregar a mostradas
    cartasMostradas.push(carta.id);



    //alert("aqui");
    // Crear imagen para carta actual
    const img = document.createElement('img');
    img.src = carta.imagen;
    img.alt = carta.nombre;
    img.className = 'card-image';
    /*	
        img.onerror = function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiNGRkZGRkUiLz48dGV4dCB4PSIxMDAiIHk9IjEwMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTU5NTk1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Jmx0O2ltZyBkZSAnKyhjYXJ0YS5uYW1lKSsnJmd0OzwvdGV4dD48L3N2Zz4=';
            this.alt = 'Imagen no disponible';
        };
    */

    // Actualizar carta actual
    elementos.currentCard.innerHTML = '';
    elementos.currentCard.appendChild(img);
    elementos.cardName.textContent = carta.nombre;

    // Actualizar historial
    historialCartas.unshift(carta);
    if (historialCartas.length > 3) {
        historialCartas.pop();
    }

    actualizarHistorialVisual();

    // Actualizar estadísticas
    actualizarEstadisticas();

    // Anunciar por voz (solo el nombre de la carta)
    if (elementos.voiceToggle.checked) {
        anunciarCarta(carta);
    }
}

// Actualizar historial visual
function actualizarHistorialVisual() {
    elementos.historyCards.innerHTML = '';

    historialCartas.forEach(carta => {
        const historyCard = document.createElement('div');
        historyCard.className = 'history-card';

        const img = document.createElement('img');
        img.src = carta.imagen;
        img.alt = carta.nombre;

        /*        img.onerror = function() {
                    this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNGRkZGRkUiLz48dGV4dCB4PSI1MCIgeT0iNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSI4IiBmaWxsPSIjOTU5NTk1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Jmx0O2ltZyBkZSAnKyhjYXJ0YS5uYW1lKSsnJmd0OzwvdGV4dD48L3N2Zz4=';
                    this.alt = 'Imagen no disponible';
                };
        */
        historyCard.appendChild(img);
        elementos.historyCards.appendChild(historyCard);
    });

    // Si no hay cartas en el historial, mostrar placeholder
    if (historialCartas.length === 0) {
        elementos.historyCards.innerHTML = `
            <div class="history-placeholder">
                <p>Aquí aparecerán las últimas 3 cartas</p>
            </div>
        `;
    }
}

// Actualizar estadísticas
function actualizarEstadisticas() {
    elementos.remainingCards.textContent = cartasDisponibles.length;
    elementos.shownCards.textContent = cartasMostradas.length;
}

// Anunciar carta por voz (solo el nombre)
function anunciarCarta(carta) {
    const texto = carta.nombre;
    hablar(texto);

    // Mostrar notificación
    mostrarNotificacionVoz(`Anunciando: ${carta.nombre}`);
}

// Función para hablar texto
function hablar(texto) {
    if (!speechSynthesis || !elementos.voiceToggle.checked) return;

    // Cancelar speech en curso
    speechSynthesis.cancel();

    // Crear nuevo utterance
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = 'es-MX';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Usar voz seleccionada si existe
    if (vozSeleccionada) {
        utterance.voice = vozSeleccionada;
    }

    // Evento al terminar
    utterance.onend = () => {
        ocultarNotificacionVoz();
    };

    // Hablar
    speechSynthesis.speak(utterance);
}

// Probar voz
function probarVoz() {
    const textoPrueba = "Esta es una prueba de la voz de la Lotería Mexicana.";
    hablar(textoPrueba);
    mostrarNotificacionVoz("Probando voz...");
}

// Mostrar notificación de voz
function mostrarNotificacionVoz(texto) {
    elementos.notificationText.textContent = texto;
    elementos.voiceNotification.style.display = 'block';

    // Ocultar después de 3 segundos
    setTimeout(() => {
        if (!speechSynthesis.speaking) {
            ocultarNotificacionVoz();
        }
    }, 3000);
}

// Ocultar notificación de voz
function ocultarNotificacionVoz() {
    elementos.voiceNotification.style.display = 'none';
}

// Inicializar la aplicación cuando se cargue la página
document.addEventListener('DOMContentLoaded', init);


// script.js - Versión mejorada con compatibilidad

// ... (código anterior de variables y cartas se mantiene igual)

// Variables globales
let vozCompatibilidad = {
    disponible: false,
    motivoError: '',
    navegador: '',
    sistema: ''
};

// Detectar compatibilidad
function detectarCompatibilidadVoz() {
    vozCompatibilidad.disponible = 'speechSynthesis' in window;

    if (!vozCompatibilidad.disponible) {
        vozCompatibilidad.motivoError = 'API SpeechSynthesis no soportada';
        return;
    }

    // Detectar navegador
    const userAgent = navigator.userAgent.toLowerCase();
    if (userAgent.includes('chrome')) {
        vozCompatibilidad.navegador = 'Chrome';
    } else if (userAgent.includes('firefox')) {
        vozCompatibilidad.navegador = 'Firefox';
    } else if (userAgent.includes('safari') && !userAgent.includes('chrome')) {
        vozCompatibilidad.navegador = 'Safari';
    } else if (userAgent.includes('edge')) {
        vozCompatibilidad.navegador = 'Edge';
    } else {
        vozCompatibilidad.navegador = 'Desconocido';
    }

    // Detectar sistema operativo
    if (userAgent.includes('android')) {
        vozCompatibilidad.sistema = 'Android';
    } else if (userAgent.includes('ios') || userAgent.includes('iphone') || userAgent.includes('ipad')) {
        vozCompatibilidad.sistema = 'iOS';
    } else if (userAgent.includes('windows')) {
        vozCompatibilidad.sistema = 'Windows';
    } else if (userAgent.includes('mac')) {
        vozCompatibilidad.sistema = 'macOS';
    } else {
        vozCompatibilidad.sistema = 'Desconocido';
    }

    // Problemas conocidos
    if (vozCompatibilidad.navegador === 'Safari' && vozCompatibilidad.sistema === 'iOS') {
        vozCompatibilidad.disponible = false;
        vozCompatibilidad.motivoError = 'iOS Safari tiene restricciones severas para la API de voz';
    }
}

// Función mejorada para hablar con manejo de errores
function hablar(texto) {
    if (!speechSynthesis || !elementos.voiceToggle.checked) {
        return false;
    }

    // Detectar si estamos en iOS Safari (problema conocido)
    const esIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const esSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

    if (esIOS && esSafari) {
        mostrarAlertaIOS();
        return false;
    }

    try {
        // Cancelar speech en curso
        speechSynthesis.cancel();

        // Crear nuevo utterance
        const utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'es-MX';
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        // Usar voz seleccionada si existe
        if (vozSeleccionada) {
            utterance.voice = vozSeleccionada;
        }

        // Manejo de eventos
        utterance.onstart = () => {
            mostrarNotificacionVoz(`Hablando: ${texto}`);
        };

        utterance.onend = () => {
            ocultarNotificacionVoz();
        };

        utterance.onerror = (event) => {
            console.error('Error en síntesis de voz:', event);
            // mostrarNotificacionVoz('Error en voz - usando alternativa');
            // Fallback a alerta visual
            // mostrarAlertaVisual(texto);
        };

        // Intentar hablar
        speechSynthesis.speak(utterance);

        // Timeout de seguridad
        setTimeout(() => {
            if (speechSynthesis.speaking) {
                speechSynthesis.cancel();
            }
        }, 5000);

        return true;

    } catch (error) {
        console.error('Error al intentar hablar:', error);
        mostrarAlertaVisual(texto);
        return false;
    }
}

// Alternativa para iOS/Safari
function mostrarAlertaIOS() {
    const alerta = document.createElement('div');
    alerta.className = 'ios-alert';
    alerta.innerHTML = `
        <div class="ios-alert-content">
            <h3><i class="fas fa-microphone-slash"></i> Restricción de iOS</h3>
            <p>iOS/Safari limita la función de voz. Para activarla:</p>
            <ol>
                <li>Toca la pantalla antes de iniciar</li>
                <li>Usa Chrome o Firefox en iOS</li>
                <li>O desactiva "Bloqueo de Contenido" en Ajustes</li>
            </ol>
            <button onclick="this.parentElement.parentElement.remove()">Entendido</button>
        </div>
    `;
    document.body.appendChild(alerta);
}

// Alternativa visual cuando la voz falla
function mostrarAlertaVisual(texto) {
    const visualAlert = document.createElement('div');
    visualAlert.className = 'visual-alert';
    visualAlert.innerHTML = `
        <div class="visual-alert-content">
            <i class="fas fa-comment-alt"></i>
            <strong>Carta anunciada:</strong> ${texto}
            <span class="close-alert" onclick="this.parentElement.parentElement.remove()">×</span>
        </div>
    `;
    document.body.appendChild(visualAlert);

    // Auto-remover después de 3 segundos
    setTimeout(() => {
        if (visualAlert.parentNode) {
            visualAlert.remove();
        }
    }, 3000);
}

// Inicialización mejorada
function init() {
    detectarCompatibilidadVoz();

    if (!vozCompatibilidad.disponible) {
        console.warn('Voz no disponible:', vozCompatibilidad.motivoError);
        elementos.voiceToggle.disabled = true;
        elementos.voiceToggle.parentElement.innerHTML +=
            '<span class="voice-warning"> (No disponible en este dispositivo)</span>';
    }

    cargarVoces();
    actualizarEstadisticas();
    configurarEventListeners();

    // Configurar Speech Synthesis
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = cargarVoces;
    }
}

// ... (resto del código se mantiene igual)