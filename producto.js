const params = new URLSearchParams(window.location.search);
const productId = parseInt(params.get('id')) || 1;
const producto = camisetas.find(c => c.id === productId) || camisetas[0];

const imagenesProducto = [
  `camisetas/${producto.carpeta}/modelo.jpg`,
  `camisetas/${producto.carpeta}/detalle.jpg`
];

document.title = `${producto.name} | Goldem Street`;
document.getElementById('product-tag').textContent = producto.tag;
document.getElementById('product-name').textContent = producto.name;
document.getElementById('product-price').textContent = `$${producto.price.toFixed(2)}`;
document.getElementById('product-desc').textContent = producto.desc;

const mainImage = document.getElementById('main-image');
const thumbnailsContainer = document.getElementById('thumbnails');

mainImage.src = imagenesProducto[0];

imagenesProducto.forEach((imgSrc, index) => {
  const btn = document.createElement('button');
  btn.className = `thumb-btn ${index === 0 ? 'active' : ''}`;
  btn.innerHTML = `<img src="${imgSrc}" alt="Vista ${index + 1}">`;
  
  btn.addEventListener('click', () => {
    mainImage.src = imgSrc;
    document.querySelectorAll('.thumb-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });

  thumbnailsContainer.appendChild(btn);
});

const mensajeProducto = `Hola Goldem Street, estuve viendo la "${producto.name}" en su web y quiero información.`;
document.getElementById('product-whatsapp').href = getWhatsAppLink(mensajeProducto);
document.getElementById('nav-whatsapp').href = getWhatsAppLink("Hola Goldem Street, vengo de su web y quiero hacer una consulta.");
