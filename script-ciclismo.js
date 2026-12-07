
const cyclingProducts = [
  {
    name: "Botella STEELWAVE",
    variant: "ACCESORIOS",
    image: "assets/botella.jpg"
  },
  {
    name: "Visera STEELWAVE",
    variant: "ACCESORIOS",
    image: "assets/visera.jpg"
  },
  {
    name: "Camiseta MTB STEELWAVE",
    variant: "MOUNTAIN BIKE",
    image: "assets/camiseta-mtb.jpg"
  }
];

function showCyclingProduct(index) {
  const product = cyclingProducts[index];

  if (!product) return;

  document.getElementById("cycling-detail-name").textContent =
    product.name;

  document.getElementById("cycling-detail-variant").textContent =
    product.variant;

  const image = document.getElementById("cycling-detail-img");

  image.src = product.image;
  image.alt = product.name;

  const message = "Hola, estoy interesado/a en el producto " +
    product.name +
    " de STEELWAVE. ¿Podríais darme más información?";

  document.getElementById("cycling-whatsapp").href =
    "https://wa.me/34687578884?text=" + encodeURIComponent(message);

  document.getElementById("cycling-shop-view").hidden = true;
  document.getElementById("cycling-product-view").hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function showCyclingShop() {
  document.getElementById("cycling-product-view").hidden = true;
  document.getElementById("cycling-shop-view").hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
