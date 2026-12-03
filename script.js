// 1. LÓGICA DEL CARRUSEL EN LA PORTADA
let currentSlide = 0;
const carouselImg = document.getElementById('carousel-img');
const carouselLink = document.getElementById('carousel-link');
const carouselTag = document.getElementById('carousel-tag');
const carouselTitle = document.getElementById('carousel-title');
const dotsContainer = document.getElementById('carousel-dots');

camisetas.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.className = `dot ${index === 0 ? 'active' : ''}`;
  dot.addEventListener('click', () => {
    goToSlide(index);
    resetTimer();
  });
  dotsContainer.appendChild(dot);
});

function goToSlide(index) {
  currentSlide = (index + camisetas.length) % camisetas.length;
  const item = camisetas[currentSlide];

  carouselImg.style.opacity = 0.2;
  setTimeout(() => {
    carouselImg.src = `Camisetas/${item.carpeta}/detalle.jpg`;
    carouselLink.href = `producto.html?id=${item.id}`;
    carouselTag.textContent = item.tag;
    carouselTitle.textContent = `${item.name} — $${item.price.toFixed(2)}`;
    carouselImg.style.opacity = 1;
  }, 180);

  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

document.getElementById('prev-slide').addEventListener('click', () => {
  goToSlide(currentSlide - 1);
  resetTimer();
});

document.getElementById('next-slide').addEventListener('click', () => {
  goToSlide(currentSlide + 1);
  resetTimer();
});

let slideInterval = setInterval(() => {
  goToSlide(currentSlide + 1);
}, 3500);

function resetTimer() {
  clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 3500);
}

goToSlide(0);

// 2. CUADRÍCULA DE "LO MÁS BUSCADO"
const productGrid = document.getElementById('product-grid');

camisetas.forEach(item => {
  const mensajeProducto = `Hola Goldem Street, me interesa la "${item.name}" ¿Me das más información?`;
  const rutaImagenPreview = `Camisetas/${item.carpeta}/modelo.jpg`;
  const urlDetalle = `producto.html?id=${item.id}`;
  
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <a href="${urlDetalle}" class="card-link">
      <div class="product-img-box">
        <span class="badge-gold">${item.tag}</span>
        <img src="${rutaImagenPreview}" alt="${item.name}">
      </div>
    </a>
    <div class="product-details">
      <div>
        <a href="${urlDetalle}" class="card-link">
          <h3 class="product-name">${item.name}</h3>
        </a>
        <p class="product-desc">${item.desc}</p>
      </div>
      <div>
        <div class="product-price">$${item.price.toFixed(2)}</div>
        <div class="card-actions">
          <a href="${urlDetalle}" class="btn-view-details">VER FOTOS Y DETALLES</a>
          <a href="${getWhatsAppLink(mensajeProducto)}" target="_blank" class="btn-whatsapp-card">
            PEDIR POR WHATSAPP
          </a>
        </div>
      </div>
    </div>
  `;
  productGrid.appendChild(card);
});

// 3. ENLACES GENERALES DE WHATSAPP
const mensajeGeneral = "Hola Goldem Street, vengo de su página web y quiero información sobre sus camisetas.";
document.getElementById('nav-whatsapp').href = getWhatsAppLink(mensajeGeneral);
document.getElementById('footer-whatsapp').href = getWhatsAppLink(mensajeGeneral);
document.getElementById('floating-whatsapp').href = getWhatsAppLink(mensajeGeneral);
