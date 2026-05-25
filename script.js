const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const mapDiv = document.getElementById("map");

const memoryCard = document.getElementById("memoryCard");
const memoryTitle = document.getElementById("memoryTitle");
const memoryText = document.getElementById("memoryText");

const sceneOverlay = document.getElementById("sceneOverlay");
const sceneVideo = document.getElementById("sceneVideo");
const sceneText = document.getElementById("sceneText");
const bgMusic = document.getElementById("bgMusic");

const finalScreen = document.getElementById("finalScreen");

let map;

const locations = [
  {
    coords: [4.6097, -74.072],
    title: "Nuestro inicio ❤️",
    text: "Aquí comenzó todo.",
    video: "videos/inicio.mp4"
  },

  {
    coords: [4.4389, -75.2322],
    title: "Primera aventura ✈️",
    text: "Nuestro primer viaje juntos✈️",
    video: "videos/primero.mp4"
  },
    {
    coords: [4.4483, -75.2103],
    title: "Segunda aventura ✈️",
    text: "Y decidimos volver a viajar juntos✈️",
    video: "videos/segundo.mp4"
  },
   {
    coords: [4.5379, -75.7690],
    title: "tercer aventura ✈️",
    text: "Exploramos nuevas aventuras",
    video: "videos/tercero.mp4"
  },
   {
    coords: [4.6370, -75.4865],
    title: "cuarta aventura ✈️",
    text: "Y esas escapadas fueron increíbles",
    video: "videos/cuarto.mp4"
  },
   {
    coords: [3.2347, -75.1681],
    title: "Desierto de la Tatacoa 🌵❤️",
    text: "Bajo las estrellas vivimos uno de nuestros momentos más mágicos.",
    video: "videos/quinto.mp4"
    },
    {
    coords: [5.5483, -72.9267],
    title: "Lago de Tota 🌊❤️",
    text: "Entre el frío, las montañas y el agua infinita, seguimos escribiendo nuestra historia.",
    video: "videos/sexto.mp4"
    },
    {
    coords: [21.1619, -86.8515],
    title: "Cancún 🌴❤️",
    text: "Entre el mar turquesa y los atardeceres, seguimos descubriendo el mundo juntos.",
    video: "videos/septimo.mp4"
    },
    {
    coords: [52.5200, 13.4050],
    title: "Berlín 🇩🇪❤️",
    text: "Después de tantos caminos, aventuras y kilómetros… nuestro destino final siempre fue encontrarnos una y otra vez.",
    video: "videos/octavo.mp4"
    }
];


startBtn.addEventListener("click", async () => {

  try {

    bgMusic.volume = 0.2;

    await bgMusic.play();

  } catch(error) {

    console.log("Error audio:", error);

  }

  intro.style.display = "none";
  mapDiv.style.display = "block";

  initMap();

});
function initMap() {

  map = L.map('map').setView([4.6097, -74.0817], 11);

  L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    {
      attribution: '&copy; OpenStreetMap'
    }
  ).addTo(map);

  const route = locations.map(loc => loc.coords);

  const polyline = L.polyline(route, {
    color: '#00ffcc',
    weight: 5
  }).addTo(map);

  map.fitBounds(polyline.getBounds());

  animateRoute(route);

  locations.forEach((loc, index) => {

    const marker = L.marker(loc.coords).addTo(map);

    marker.on('click', () => {

      memoryCard.classList.remove("hidden");

      memoryTitle.innerText = loc.title;
      memoryText.innerText = loc.text;

    });

  });

}



async function animateRoute() {

  for (const location of locations) {

    // mover mapa
    map.flyTo(location.coords, 14, {
      duration: 4
    });

    // esperar a que termine movimiento
    await wait(5000);

    // mostrar escena
    await showScene(location);

  }

  // FINAL
  showFinalScreen();

}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


function showScene(location) {

  return new Promise((resolve) => {

    sceneOverlay.classList.remove("hidden");

    sceneVideo.src = location.video;

    sceneText.innerText = location.text;

    sceneVideo.load();

    sceneVideo.play();

    // cuando termina el video
    sceneVideo.onended = () => {

      sceneOverlay.classList.add("hidden");

      resolve();

    };

  });

}

function showFinalScreen() {

  // detener música
  bgMusic.pause();

  // ocultar mapa
  mapDiv.style.display = "none";

  // mostrar pantalla final
  finalScreen.classList.remove("hidden");

}
