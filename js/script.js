document.addEventListener("DOMContentLoaded", () => {
    // ... teu código do mapa aqui ...

    // Lógica do Menu Hambúrguer
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            // Alterna a classe 'active' na lista e no botão
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Fechar o menu ao clicar num link (Melhor UX)
        document.querySelectorAll('.nav-links li a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
});


document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});



let map, normalLayer, satLayer;

document.addEventListener("DOMContentLoaded", () => {

    const local = [38.6664, -9.1769];

    // Inicialização do Mapa
    map = L.map('map', {
        zoomControl: true,
        scrollWheelZoom: false, // Melhor UX: evita zoom ao rolar a página
        dragging: true
    }).setView(local, 17);

    // Camadas
    normalLayer = L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(map);

    satLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles © Esri'
    });

    // Marcador
    const marker = L.marker(local).addTo(map)
        .bindPopup("<b>Instituto Piaget</b><br>Avenida Jorge Peixinho");

    marker.on('click', () => {
        map.flyTo(local, 18, { duration: 1.2 });
    });
    
    // Corrige problema de renderização do mapa se a janela for redimensionada
    window.addEventListener('resize', () => {
        map.invalidateSize();
    });
});

// Trocar camadas
function trocarCamada(tipo) {
    if (tipo === 'normal') {
        map.removeLayer(satLayer);
        normalLayer.addTo(map);
    }
    if (tipo === 'sat') {
        map.removeLayer(normalLayer);
        satLayer.addTo(map);
    }
}

// Efeito 3D
function efeito3D() {
    const mapaElement = document.getElementById("map");
    mapaElement.classList.toggle("map-3d");
    
    // Recalcula tamanho do mapa após transição CSS
    setTimeout(() => {
        map.invalidateSize();
    }, 600);
}


// Script para o botão de play/pause do vídeo
document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("meuVideo");
    const playPauseBtn = document.getElementById("playPause");

    if (video && playPauseBtn) {
        // Clicar no botão controla o vídeo
        playPauseBtn.addEventListener("click", togglePlay);
        // Clicar no próprio vídeo também controla
        video.addEventListener("click", togglePlay);

        function togglePlay() {
            if (video.paused) {
                video.play();
                playPauseBtn.textContent = "❚❚"; // Ícone Pause
                playPauseBtn.style.opacity = "0.5"; // Fica mais transparente quando toca
            } else {
                video.pause();
                playPauseBtn.textContent = "▶"; // Ícone Play
                playPauseBtn.style.opacity = "1";
            }
        }
    }
});

// Carousel functionality e Modal
document.addEventListener("DOMContentLoaded", () => {
    const carouselInner = document.querySelector('.carousel-inner');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const carouselImages = document.querySelectorAll('.carousel-img');
    
    // Elementos do Modal
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close');
    
    // Lógica do Carrossel
    if (carouselInner && prevBtn && nextBtn) {
        let currentIndex = 0;
        const totalImages = carouselInner.children.length;

        function updateCarousel() {
            const translateX = -currentIndex * 100;
            carouselInner.style.transform = `translateX(${translateX}%)`;
        }

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : totalImages - 1;
            updateCarousel();
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex < totalImages - 1) ? currentIndex + 1 : 0;
            updateCarousel();
        });

        // Loop automático (Opcional - remova se não quiser)
        // setInterval(() => { nextBtn.click(); }, 5000);
    }

    // Lógica do Modal (Janela ao clicar na imagem)
    if (modal && modalImage) {
        carouselImages.forEach(img => {
            img.addEventListener('click', () => {
                modalImage.src = img.src;
                modal.classList.add('active');
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        });
    }
});





