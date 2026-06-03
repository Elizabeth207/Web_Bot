const countriesData = {
    'Peru': {
        mainImg: '/static/img/peru.jpg',
        places: [
            { name: 'Machu Picchu', desc: 'La joya de los Incas, una maravilla del mundo moderno.', img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=600&q=80' },
            { name: 'Cusco', desc: 'Ciudad imperial llena de historia y arquitectura colonial.', img: '/static/img/cusco.jpg' },
            { name: 'Montaña 7 Colores', desc: 'Un paisaje surrealista a más de 5000 metros.', img: '/static/img/montaña.jpg' },
            { name: 'Líneas de Nazca', desc: 'Misteriosos geoglifos en medio del desierto.', img: '/static/img/nasca.jpg' },
            { name: 'Lago Titicaca', desc: 'El lago navegable más alto del mundo.', img: '/static/img/lago.jpg' },
            { name: 'Cañón del Colca', desc: 'Uno de los cañones más profundos, hogar del Cóndor.', img: '/static/img/colca.jpg' }
        ]
    },
    'Francia': {
        mainImg: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
        places: [
            { name: 'Torre Eiffel', desc: 'El símbolo más icónico de la elegancia francesa.', img: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=600&q=80' },
            { name: 'Museo del Louvre', desc: 'Hogar de las obras de arte más famosas del mundo.', img: '/static/img/Museo del Louvre.jpg' },
            { name: 'Mont Saint-Michel', desc: 'Una abadía mágica que emerge del mar.', img: '/static/img/Mont Saint-Michel.jpg' },
            { name: 'Costa Azul', desc: 'Playas de ensueño y lujo en el Mediterráneo.', img: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=600&q=80' },
            { name: 'Valle del Loira', desc: 'Castillos de cuento rodeados de viñedos.', img: '/static/img/Valle del Loira.jpg' },
            { name: 'Campos de Lavanda', desc: 'El aroma y color de la Provenza.', img: '/static/img/Campos de Lavanda.jpg' }
        ]
    },
    'Italia': {
        mainImg: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1200&q=80',
        places: [
            { name: 'Coliseo Romano', desc: 'La grandeza del antiguo Imperio Romano.', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80' },
            { name: 'Venecia', desc: 'Canales románticos y arquitectura gótica.', img: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=600&q=80' },
            { name: 'Florencia', desc: 'La cuna del Renacimiento artístico.', img: '/static/img/Florencia.jpg' },
            { name: 'Costa Amalfitana', desc: 'Pueblos coloridos colgando sobre el mar.', img: 'https://images.unsplash.com/photo-1533903345306-15d1c30952de?auto=format&fit=crop&w=600&q=80' },
            { name: 'Cinque Terre', desc: 'Cinco joyas costeras de la Liguria.', img: '/static/img/Cinque Terre.jpg' },
            { name: 'Toscana', desc: 'Colinas doradas y los mejores vinos del mundo.', img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=600&q=80' }
        ]
    },
    'Japón': {
        mainImg: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
        places: [
            { name: 'Monte Fuji', desc: 'El pico sagrado y símbolo nacional.', img: '/static/img/Monte Fuji.jpg' },
            { name: 'Kyoto', desc: 'Templos milenarios y jardines zen.', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80' },
            { name: 'Tokyo Shibuya', desc: 'La vibrante energía de la metrópoli moderna.', img: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=600&q=80' },
            { name: 'Nara', desc: 'Donde los ciervos pasean entre templos.', img: 'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=600&q=80' },
            { name: 'Osaka Dotonbori', desc: 'El paraíso de la comida callejera y luces neón.', img: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600&q=80' },
            { name: 'Castillo de Himeji', desc: 'El castillo más hermoso y mejor conservado.', img: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80' }
        ]
    },
    'España': {
        mainImg: '/static/img/españa.jpg',
        places: [
            { name: 'Sagrada Familia', desc: 'La obra maestra inacabada de Gaudí.', img: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=600&q=80' },
            { name: 'Alhambra de Granada', desc: 'Tesoro de la arquitectura hispanomusulmana.', img: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=600&q=80' },
            { name: 'Plaza de España', desc: 'La joya monumental de Sevilla.', img: '/static/img/Plaza de España.jpg' },
            { name: 'Madrid Real', desc: 'Historia y elegancia en el corazón de España.', img: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=600&q=80' },
            { name: 'Ibiza', desc: 'Aguas cristalinas y la mejor vida nocturna.', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80' },
            { name: 'Costa del Sol', desc: 'Sol eterno y playas mediterráneas.', img: '/static/img/Costa del Sol.jpg' }
        ]
    },
    'Suiza': {
        mainImg: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
        places: [
            { name: 'Los Alpes', desc: 'Majestuosidad nevada y aire puro.', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80' },
            { name: 'Lucerna', desc: 'Un lago cristalino y puentes medievales.', img: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=600&q=80' },
            { name: 'Zermatt', desc: 'El icónico Matterhorn y esquí de lujo.', img: 'https://images.unsplash.com/photo-1535262412227-85541e910204?auto=format&fit=crop&w=600&q=80' },
            { name: 'Interlaken', desc: 'El corazón de la aventura en Suiza.', img: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=600&q=80' },
            { name: 'Ginebra', desc: 'Elegancia internacional a orillas del lago.', img: '/static/img/Ginebra.jpg' },
            { name: 'Cascadas del Rin', desc: 'El espectáculo de agua más grande de Europa.', img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80' }
        ]
    },
    'Brasil': {
        mainImg: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80',
        places: [
            { name: 'Cristo Redentor', desc: 'La bendición sobre Rio de Janeiro.', img: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=600&q=80' },
            { name: 'Cataratas del Iguazú', desc: 'La fuerza de la naturaleza en estado puro.', img: '/static/img/Cataratas del Iguazú.jpg' },
            { name: 'Amazonas', desc: 'El pulmón verde del mundo y su biodiversidad.', img: '/static/img/Amazonas.jpg' },
            { name: 'Fernando de Noronha', desc: 'Paraíso ecológico y playas vírgenes.', img: '/static/img/Fernando de Noronha.jpg' },
            { name: 'Salvador de Bahía', desc: 'Cultura, color y ritmos africanos.', img: '/static/img/Salvador de Bahía.jpg' },
            { name: 'Copacabana', desc: 'La playa más famosa y vibrante del mundo.', img: 'https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?auto=format&fit=crop&w=600&q=80' }
        ]
    },
    'Estados Unidos': {
        mainImg: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1200&q=80',
        places: [
            { name: 'Grand Canyon', desc: 'Una inmensidad que quita el aliento.', img: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=600&q=80' },
            { name: 'New York City', desc: 'La ciudad que nunca duerme y su skyline.', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80' },
            { name: 'Yellowstone', desc: 'Geiseres, vida salvaje y naturaleza indómita.', img: '/static/img/Yellowstone.jpg' },
            { name: 'Golden Gate', desc: 'El puente más icónico de San Francisco.', img: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=600&q=80' },
            { name: 'Miami South Beach', desc: 'Sol, arte decó y estilo de vida glamuroso.', img: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&w=600&q=80' },
            { name: 'Las Vegas Strip', desc: 'El espectáculo de luces y entretenimiento mundial.', img: '/static/img/Las Vegas Strip.jpg' }
        ]
    },
    'Grecia': {
        mainImg: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
        places: [
            { name: 'Santorini', desc: 'Cúpulas azules y atardeceres de ensueño.', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80' },
            { name: 'Atenas - Partenón', desc: 'El origen de la civilización occidental.', img: '/static/img/Atenas - Partenón.jpg' },
            { name: 'Mykonos', desc: 'Laberintos blancos y playas cosmopolitas.', img: '/static/img/Mykonos.jpg' },
            { name: 'Meteora', desc: 'Monasterios suspendidos entre las nubes.', img: 'https://images.unsplash.com/photo-1505672678657-cc7037095e60?auto=format&fit=crop&w=600&q=80' },
            { name: 'Creta', desc: 'Historia minoica y aguas de color turquesa.', img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=600&q=80' },
            { name: 'Zakynthos', desc: 'La playa del naufragio más famosa de Grecia.', img: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=600&q=80' }
        ]
    }
};

// --- Inicialización y Renderizado ---
document.addEventListener('DOMContentLoaded', () => {
    // Quitar Preloader
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) preloader.style.opacity = '0';
        setTimeout(() => preloader?.remove(), 500);
    }, 1000);

    renderCountries();
    initThreeJS();
});

function renderCountries() {
    const grid = document.getElementById('countries-grid');
    grid.innerHTML = '';

    Object.keys(countriesData).forEach((country, index) => {
        const data = countriesData[country];
        const card = document.createElement('div');
        card.className = `country-card animate__animated animate__fadeInUp`;
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <img src="${data.mainImg}" alt="${country}" loading="lazy">
            <div class="palm-icon"><i class="fas fa-map-marked-alt"></i></div>
            <div class="country-overlay">
                <h3>${country}</h3>
                <p>Descubre ${data.places.length} destinos increíbles</p>
                <div class="explore-btn">Explorar <i class="fas fa-arrow-right"></i></div>
            </div>
        `;
        
        card.onclick = () => showCountryDetail(country);
        grid.appendChild(card);
    });
}

// --- Detalle de País ---
const detailView = document.getElementById('detail-view');
const closeDetail = document.getElementById('close-detail');

function showCountryDetail(country) {
    const data = countriesData[country];
    const title = document.getElementById('country-title');
    const gallery = document.getElementById('country-gallery');

    title.textContent = country;
    gallery.innerHTML = '';

    const placeIcons = ['fa-landmark', 'fa-mountain', 'fa-water', 'fa-city', 'fa-tree', 'fa-umbrella-beach', 'fa-hotel', 'fa-route'];

    data.places.forEach((place, index) => {
        const placeCard = document.createElement('div');
        placeCard.className = 'place-card animate__animated animate__fadeInUp';
        placeCard.style.animationDelay = `${index * 0.1}s`;
        
        placeCard.innerHTML = `
            <img src="${place.img}" alt="${place.name}" loading="lazy">
            <div class="image-overlay"></div>
            <div class="card-icon"><i class="fas ${placeIcons[index % placeIcons.length]}"></i></div>
            <div class="place-info">
                <h4>${place.name}</h4>
                <p>${place.desc}</p>
                ${place.link ? `<a href="${place.link}" target="_blank" class="place-link">Ver más detalles <i class="fas fa-external-link-alt"></i></a>` : ''}
            </div>
        `;
        gallery.appendChild(placeCard);
    });

    detailView.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Bloquear scroll
}

closeDetail.onclick = () => {
    detailView.classList.add('hidden');
    document.body.style.overflow = 'auto'; // Habilitar scroll
};

// --- Robot 3D y Chatbot ---
let scene, camera, renderer, robot, mixer;
let clock = new THREE.Clock();

function initThreeJS() {
    const container = document.getElementById('robot-container');
    if (!container) return;
    
    const width = container.clientWidth;
    const height = container.clientHeight;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7); // Distancia estable

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1));
    const dl = new THREE.DirectionalLight(0xffffff, 1);
    dl.position.set(5, 5, 5);
    scene.add(dl);

    const loader = new THREE.GLTFLoader();
    loader.load('/static/models/Animated Robot.glb', (gltf) => {
        robot = gltf.scene;
        
        // Escala equilibrada para visualización completa
        robot.scale.set(1.0, 1.0, 1.0); 
        robot.position.y = -1.6; 
        scene.add(robot);

        // Configurar animaciones si el modelo las tiene
        if (gltf.animations && gltf.animations.length > 0) {
            mixer = new THREE.AnimationMixer(robot);
            const action = mixer.clipAction(gltf.animations[0]); // Reproduce la primera animación
            action.play();
        }
        
        animate();
    }, undefined, (err) => console.error('Error cargando Animated Robot:', err));
}

function animate() {
    requestAnimationFrame(animate);
    
    let delta = clock.getDelta();
    if (mixer) mixer.update(delta);

    if (robot) {
        // Rotación suave para que se vea dinámico
        robot.rotation.y += 0.005;
        // Flotación suave ajustada a la nueva posición base -1.6
        robot.position.y = -1.6 + Math.sin(Date.now() * 0.002) * 0.05;
    }
    
    renderer.render(scene, camera);
}

// Chatbot UI
const chatWindow = document.getElementById('chat-window');
const robotContainer = document.getElementById('robot-container');
const closeChat = document.getElementById('close-chat');
const sendBtn = document.getElementById('send-chat');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');
const typingIndicator = document.getElementById('typing-indicator');
const voiceBtn = document.getElementById('voice-btn');
const ttsToggle = document.getElementById('tts-toggle');
const quickRepliesContainer = document.getElementById('quick-replies');

// Variable para controlar TTS
let isTTSActive = true;

// Función para obtener la hora actual formateada
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

// Agregar mensaje de bienvenida al cargar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        addMessage('¡Hola! Soy tu guía virtual. ¿A qué país te gustaría viajar hoy?', 'bot');
    }, 500);
});

robotContainer.onclick = () => {
    chatWindow.classList.toggle('hidden');
    if (!chatWindow.classList.contains('hidden')) chatInput.focus();
};

closeChat.onclick = () => chatWindow.classList.add('hidden');

async function sendMessage(text = null) {
    const messageText = text || chatInput.value.trim();
    if (!messageText) return;

    addMessage(messageText, 'user');
    chatInput.value = '';
    typingIndicator.classList.remove('hidden');

    try {
        const res = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: messageText })
        });
        const data = await res.json();
        typingIndicator.classList.add('hidden');
        addMessage(data.response || "Error de conexión.", 'bot');
        
        // Hablar la respuesta si TTS está activado
        if (isTTSActive) {
            speakText(data.response || "Error de conexión.");
        }
    } catch (e) {
        typingIndicator.classList.add('hidden');
        addMessage("Error en el servidor.", 'bot');
    }
}

function addMessage(text, type) {
    const container = document.createElement('div');
    container.className = `message-container ${type}`;

    const avatar = document.createElement('div');
    avatar.className = `avatar ${type}`;
    avatar.innerHTML = type === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

    const wrapper = document.createElement('div');
    wrapper.className = 'message-wrapper';

    const message = document.createElement('div');
    message.className = `message ${type === 'user' ? 'user-message' : 'bot-message'}`;
    message.textContent = text;

    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = getCurrentTime();

    wrapper.appendChild(message);
    wrapper.appendChild(time);
    container.appendChild(avatar);
    container.appendChild(wrapper);

    chatMessages.appendChild(container);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.onclick = () => sendMessage();
chatInput.onkeypress = (e) => { if (e.key === 'Enter') sendMessage(); };

// Event listeners para botones de respuesta rápida
quickRepliesContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('quick-reply-btn')) {
        const text = e.target.getAttribute('data-text');
        sendMessage(text);
    }
});

// --- Funcionalidad de Voz ---

// 1. Reconocimiento de Voz (Speech to Text)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let isListening = false;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'es-ES';
    recognition.interimResults = false;

    recognition.onstart = () => {
        isListening = true;
        voiceBtn.classList.add('listening');
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        chatInput.value = transcript;
        sendMessage();
    };

    recognition.onerror = (event) => {
        console.error('Error en reconocimiento:', event.error);
        stopListening();
    };

    recognition.onend = () => {
        stopListening();
    };
}

function toggleVoice() {
    if (!SpeechRecognition) {
        alert('Tu navegador no soporta reconocimiento de voz.');
        return;
    }

    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
    }
}

function stopListening() {
    isListening = false;
    voiceBtn.classList.remove('listening');
}

voiceBtn.onclick = toggleVoice;

// 2. Síntesis de Voz (Text to Speech)
function speakText(text) {
    if (!('speechSynthesis' in window)) {
        return;
    }

    // Cancelar cualquier habla anterior
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 1;
    utterance.pitch = 1;

    // Intentar usar una voz en español
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(voice => voice.lang.includes('es'));
    if (spanishVoice) {
        utterance.voice = spanishVoice;
    }

    window.speechSynthesis.speak(utterance);
}

// Toggle TTS
ttsToggle.onclick = () => {
    isTTSActive = !isTTSActive;
    ttsToggle.classList.toggle('active', isTTSActive);
    ttsToggle.innerHTML = isTTSActive 
        ? '<i class="fas fa-volume-up"></i>' 
        : '<i class="fas fa-volume-mute"></i>';
};

// Inicializar voces (necesario para algunos navegadores)
if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}

// Parallax Effect
window.addEventListener('scroll', () => {
    const parallax = document.querySelector('.parallax-bg');
    if (parallax) {
        let offset = window.pageYOffset;
        parallax.style.transform = `translateY(${offset * 0.5}px) scale(1.1)`;
    }
});
