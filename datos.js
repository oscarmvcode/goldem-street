// ÚNICA LISTA DE CAMISETAS (01 a 21)
const camisetas = [
  {
    id: 1,
    carpeta: "01",
    name: "VICE NIGHTS 🌃",
    price: 15.00,
    tag: "TOP VENTAS",
    desc: "Negra, elegante, lujo y actitud en una sola camiseta."
  },
  {
    id: 2,
    carpeta: "02",
    name: "MUSCLE FREAKS 💪",
    price: 15.00,
    tag: "NUEVO DROP",
    desc: "Chiquito pero con más actitud que todo el gym. Frente limpio, espalda que habla sola. Verde oscuro, elegante."
  },
  {
    id: 3,
    carpeta: "03",
    name: "🤫",
    price: 15.00,
    tag: "EXCLUSIVO",
    desc: "Elegante, seca y sin dar explicaciones."
  },
  {
    id: 4,
    carpeta: "04",
    name: "FLY 23 🏀",
    price: 15.00,
    tag: "LIMITADA",
    desc: "Beige elegante por delante, historia pura por detrás."
  },
  {
    id: 5,
    carpeta: "05",
    name: "PASTEL CITY 🌇",
    price: 15.00,
    tag: "MÁS BUSCADA",
    desc: "Elegante sin esfuerzo, urbana sin gritar."
  },
  {
    id: 6,
    carpeta: "06",
    name: "MENTE EN LLAMAS 🔥⭐",
    price: 15.00,
    tag: "DROP 2026",
    desc: "Minimal, elegante y con esa mente que siempre está en otro nivel."
  },
  {
    id: 7,
    carpeta: "07",
    name: "CREMA CALI ☀️",
    price: 15.00,
    tag: "TOP VENTAS",
    desc: "Crema, suave y con flow."
  },
  {
    id: 8,
    carpeta: "08",
    name: "FIRMA ROJA ✍️",
    price: 15.00,
    tag: "NUEVO DROP",
    desc: "La que te pones cuando ya no necesitas presentarte."
  },
  {
    id: 9,
    carpeta: "09",
    name: "OLD MONEY 💙",
    price: 15.00,
    tag: "EXCLUSIVO",
    desc: "Para los que no siguen la moda. La ponen."
  },
  {
    id: 10,
    carpeta: "10",
    name: "COSTA ELEGANTE 🌊",
    price: 15.00,
    tag: "LIMITADA",
    desc: "Elegante sin esforzarte. Urbana sin perder la clase."
  },
  {
    id: 11,
    carpeta: "11",
    name: "CALI",
    price: 15.00,
    tag: "MÁS BUSCADA",
    desc: "La que te hace ver bien en cualquier foto."
  },
  {
    id: 12,
    carpeta: "12",
    name: "ROSA 23 🏀",
    price: 15.00,
    tag: "DROP 2026",
    desc: "Para las que juegan en su propia liga."
  },
  {
    id: 13,
    carpeta: "13",
    name: "ANTI BLOOM 🌸",
    price: 15.00,
    tag: "LIMITADA",
    desc: "Para los que sonríen, pero desde lejos."
  },
  {
    id: 14,
    carpeta: "14",
    name: "Ivory",
    price: 15.00,
    tag: "MÁS BUSCADA",
    desc: "Mi círculo es corto. Mi paciencia también."
  },
  {
    id: 15,
    carpeta: "15",
    name: "TRIPLE SELLO",
    price: 15.00,
    tag: "DROP 2026",
    desc: "La que se pone cuando andas en lo tuyo y no andas buscando atención."
  },
  {
    id: 16,
    carpeta: "16",
    name: "DRAGÓN DE ACERO 🐉",
    price: 15.00,
    tag: "TOP VENTAS",
    desc: "Fría, pesada y con presencia."
  },
  {
    id: 17,
    carpeta: "17",
    name: "NEÓN",
    price: 15.00,
    tag: "NUEVO DROP",
    desc: "Es para que se note que andas en otra liga."
  },
  {
    id: 18,
    carpeta: "18",
    name: "NOCHE SALVAJE",
    price: 15.00,
    tag: "EXCLUSIVO",
    desc: "Es para los que viven la noche y no le deben explicación a nadie."
  },
  {
    id: 19,
    carpeta: "19",
    name: "Camiseta Noire Luxe Heavyweight",
    price: 15.00,
    tag: "LIMITADA",
    desc: "La que te pones cuando el plan se arma."
  },
  {
    id: 20,
    carpeta: "20",
    name: "ATARDECER URBANO 🌇",
    price: 15.00,
    tag: "MÁS BUSCADA",
    desc: "Para salir con tu gente, tomarte fotos y que la tarde se sienta como película."
  },
  {
    id: 21,
    carpeta: "21",
    name: "DÚO NEÓN",
    price: 15.00,
    tag: "DROP 2026",
    desc: "La que combina con todo y se roba las miradas."
  }
];

const WHATSAPP_NUMBER = "593967129568";

function getWhatsAppLink(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}
