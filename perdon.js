
/* =========================================
   ELEMENTOS PRINCIPALES
========================================= */

const scenes = document.querySelectorAll(".scene");

const progressBar = document.getElementById("progressBar");

const curtain = document.getElementById("transitionCurtain");

const homeButton = document.getElementById("homeButton");

const restartButton = document.getElementById("restartButton");

let currentScene = 1;
let isTransitioning = false;


/* =========================================
   CAMBIAR ENTRE ESCENAS
========================================= */

function showScene(sceneNumber) {

    if (isTransitioning || sceneNumber === currentScene) {
        return;
    }

    if (sceneNumber < 1 || sceneNumber > scenes.length) {
        console.warn("La escena solicitada no existe:", sceneNumber);
        return;
    }

    const selectedScene = document.getElementById(
        `scene${sceneNumber}`
    );

    if (!selectedScene) {
        console.warn("No se encontró la escena:", sceneNumber);
        return;
    }

    isTransitioning = true;

    curtain.classList.remove("active");

    // Reiniciar animación de transición
    void curtain.offsetWidth;

    curtain.classList.add("active");

    setTimeout(() => {

        scenes.forEach(scene => {
            scene.classList.remove("active");
        });

        selectedScene.classList.add("active");

        currentScene = sceneNumber;

        // Actualizar barra de progreso para las 6 escenas
        const progress = (sceneNumber / scenes.length) * 100;

        progressBar.style.width = `${progress}%`;

        // Volver al inicio de la página
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 450);

    setTimeout(() => {

        curtain.classList.remove("active");

        isTransitioning = false;

    }, 1000);
}


/* =========================================
   BOTONES DE NAVEGACIÓN
========================================= */

// Botones que contienen data-next
document.querySelectorAll("[data-next]").forEach(button => {

    button.addEventListener("click", () => {

        const nextScene = Number(button.dataset.next);

        showScene(nextScene);

    });

});


// Volver al inicio
if (homeButton) {

    homeButton.addEventListener("click", () => {

        showScene(1);

    });

}


// Reiniciar experiencia
if (restartButton) {

    restartButton.addEventListener("click", () => {

        showScene(1);

    });

}


/* =========================================
   BIENVENIDA - PRESENTACIÓN DE FOTOGRAFÍAS
========================================= */

const welcomeScreen = document.getElementById("welcomeScreen");

const welcomePhoto = document.getElementById("welcomePhoto");

const welcomeButton = document.getElementById("welcomeButton");


// Fotografías de bienvenida
const welcomePhotos = [
    "assets/imagen4.jpeg",
    "assets/images/recuerdo-02.jpg",
    "assets/images/recuerdo-03.jpg"
];

let photoIndex = 0;

let photoTimer = null;

let photoTimeout = null;


// Mostrar fotografías una por una
function showWelcomePhoto() {

    if (!welcomePhoto) return;

    welcomePhoto.classList.remove("visible");

    welcomePhoto.classList.add("fade-out");

    photoTimeout = setTimeout(() => {

        const nextPhoto = welcomePhotos[photoIndex];

        welcomePhoto.onload = () => {

            welcomePhoto.classList.remove("fade-out");

            requestAnimationFrame(() => {

                welcomePhoto.classList.add("visible");

            });

        };

        welcomePhoto.onerror = () => {

            console.error(
                "No se pudo cargar la fotografía:",
                nextPhoto
            );

            welcomePhoto.classList.remove("visible");

        };

        welcomePhoto.src = nextPhoto;

        photoIndex++;

        if (photoIndex >= welcomePhotos.length) {
            photoIndex = 0;
        }

    }, 1200);

}


// Iniciar galería
function startWelcomeGallery() {

    if (!welcomePhotos.length || !welcomePhoto) {
        return;
    }

    showWelcomePhoto();

    photoTimer = setInterval(() => {

        showWelcomePhoto();

    }, 6500);

}


// Botón para entrar
if (welcomeButton) {

    welcomeButton.addEventListener("click", () => {

        clearInterval(photoTimer);

        clearTimeout(photoTimeout);

        welcomeButton.disabled = true;

        welcomeScreen.classList.add("leaving");

        setTimeout(() => {

            welcomeScreen.style.display = "none";

        }, 1600);

    });

}


// Iniciar automáticamente
startWelcomeGallery();


/* =========================================
   FOTOGRAFÍAS DE RECUERDOS
========================================= */

const memoryImages = document.querySelectorAll(".memory-image img");

memoryImages.forEach(image => {

    function markAsLoaded() {
        image.classList.add("loaded");
    }

    if (image.complete && image.naturalWidth > 0) {

        markAsLoaded();

    } else {

        image.addEventListener("load", markAsLoaded);

    }

    image.addEventListener("error", () => {

        console.error(
            "No se pudo cargar la imagen:",
            image.src
        );

    });

});


/* =========================================
   MODAL DE RECUERDOS
========================================= */

const memoryCards = document.querySelectorAll(".memory-card");

const memoryModal = document.getElementById("memoryModal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalClose = document.getElementById("modalClose");


memoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const image = card.dataset.image;

        const title = card.dataset.title;

        const description = card.dataset.description;

        modalImage.src = image;

        modalTitle.textContent = title;

        modalDescription.textContent = description;

        memoryModal.classList.add("active");

    });

});


// Cerrar modal
function closeMemoryModal() {

    if (memoryModal) {
        memoryModal.classList.remove("active");
    }

}


if (modalClose) {

    modalClose.addEventListener("click", closeMemoryModal);

}


// Cerrar haciendo clic fuera de la tarjeta
if (memoryModal) {

    memoryModal.addEventListener("click", event => {

        if (event.target === memoryModal) {

            closeMemoryModal();

        }

    });

}


// Cerrar con Escape
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMemoryModal();

    }

});


/* =========================================
   MÚSICA DE FONDO
========================================= */

const backgroundMusic = document.getElementById("backgroundMusic");

const soundButton = document.getElementById("soundButton");

const soundIcon = document.getElementById("soundIcon");

const soundText = document.getElementById("soundText");

let musicPlaying = false;


if (soundButton && backgroundMusic) {

    soundButton.addEventListener("click", async () => {

        if (!musicPlaying) {

            try {

                await backgroundMusic.play();

                musicPlaying = true;

                soundIcon.textContent = "♫";

                soundText.textContent = "MÚSICA ACTIVADA";

            } catch (error) {

                console.error(
                    "No se pudo reproducir la música:",
                    error
                );

                soundText.textContent = "NO SE PUDO REPRODUCIR";

            }

        } else {

            backgroundMusic.pause();

            musicPlaying = false;

            soundIcon.textContent = "♪";

            soundText.textContent = "ACTIVAR MÚSICA";

        }

    });

}


/* =========================================
   PARTÍCULAS DEL FONDO
========================================= */

const canvas = document.getElementById("particles");

let ctx = null;

let particles = [];

let animationFrame;


function resizeCanvas() {

    if (!canvas || !ctx) return;

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

    createParticles();

}


function createParticles() {

    if (!canvas) return;

    particles = [];

    const amount = Math.min(
        90,
        Math.floor(
            (canvas.width * canvas.height) / 12000
        )
    );

    for (let i = 0; i < amount; i++) {

        particles.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height,

            size: Math.random() * 2 + 0.5,

            speed: Math.random() * 0.35 + 0.1,

            opacity: Math.random() * 0.6 + 0.2

        });

    }

}


function drawParticles() {

    if (!ctx || !canvas) return;

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(particle => {

        particle.y -= particle.speed;

        if (particle.y < 0) {

            particle.y = canvas.height;

            particle.x = Math.random() * canvas.width;

        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(247, 182, 208, ${particle.opacity})`;

        ctx.fill();

    });

    animationFrame = requestAnimationFrame(drawParticles);

}


if (canvas) {

    ctx = canvas.getContext("2d");

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    drawParticles();

}


/* =========================================
   INICIALIZACIÓN
========================================= */

// Calcular el progreso inicial automáticamente
if (progressBar && scenes.length > 0) {

    progressBar.style.width =
        `${(currentScene / scenes.length) * 100}%`;

}

console.log(
    `Experiencia de Eliana iniciada correctamente. ${scenes.length} escenas detectadas.`
);
