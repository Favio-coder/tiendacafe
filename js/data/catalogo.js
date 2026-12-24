/* =====================================================================
   DATOS DEL CATÁLOGO — variedades, regiones, procesos y presentación.
   Para añadir una variedad, agrega un objeto a "cafes" con un id único
   (el id forma la ruta de la ficha: #/cafe/<id>).
   ===================================================================== */
window.KAFI_DATA = window.KAFI_DATA || {};

window.KAFI_DATA.presentacion = {
  peso: "200 g",
  precio: 38,
  moneda: "S/",
  formatos: [
    { id: "grano", nombre: "En grano" },
    { id: "molido", nombre: "Molido" }
  ]
};

window.KAFI_DATA.cafes = [
  {
    id: "tabi",
    nombre: "Tabi",
    region: "cajamarca",
    productor: "Consuelo Rubio",
    proceso: "lavado",
    notas: ["Nueces", "Avellanas", "Nibs de cacao"],
    perfil: "Chocolate y frutos secos",
    color: "#7A4E2F",
    colorSuave: "#EEDFCC"
  },
  {
    id: "gesha-rojo",
    nombre: "Gesha Rojo",
    region: "cusco",
    productor: "José Huaman Palomino",
    proceso: "lavado",
    notas: ["Jazmín", "Caramelo", "Vainilla"],
    perfil: "Floral y dulce",
    color: "#A63A4F",
    colorSuave: "#F3DCDC"
  },
  {
    id: "pacamara",
    nombre: "Pacamara",
    region: "villa-rica",
    productor: "Gino Marín Ciriaco",
    proceso: "lavado",
    notas: ["Aguaymanto", "Algarrobina", "Canela"],
    perfil: "Especiado",
    color: "#B4662C",
    colorSuave: "#F5E0CB"
  },
  {
    id: "oroazteca",
    nombre: "Oroazteca",
    region: "villa-rica",
    productor: "Sadler Marín García",
    proceso: "natural-inoculado",
    notas: ["Pasas", "Manzana verde", "Almendras"],
    perfil: "Frutal",
    color: "#B08A1E",
    colorSuave: "#F4E9C6"
  },
  {
    id: "sydra",
    nombre: "Sydra",
    region: "cajamarca",
    productor: "Blanca Flor Quispe",
    proceso: "cofermentado",
    notas: ["Jazmín", "Limoncillo", "Canela"],
    perfil: "Floral y cítrico",
    color: "#62802F",
    colorSuave: "#E3ECCF"
  }
];

/* Regiones. lat/lon son solo para ubicar los puntos del esquema. */
window.KAFI_DATA.regiones = [
  { id: "cajamarca", nombre: "Cajamarca", zona: "Norte del Perú", lat: -7.16, lon: -78.51 },
  { id: "villa-rica", nombre: "Villa Rica", zona: "Selva central del Perú (Pasco)", lat: -10.73, lon: -75.27 },
  { id: "cusco", nombre: "Cusco", zona: "Sur del Perú", lat: -13.53, lon: -71.97 }
];

/* Punto de referencia de la cafetería en el esquema de origen */
window.KAFI_DATA.destino = { nombre: "Arequipa", lat: -16.4, lon: -71.54 };

/* Descripciones generales de cada proceso (no específicas de un productor) */
window.KAFI_DATA.procesos = {
  lavado: {
    nombre: "Lavado",
    descripcion:
      "Se retira la pulpa del fruto y el grano se fermenta y lava antes de secarse. En general se asocia a tazas limpias y definidas."
  },
  "natural-inoculado": {
    nombre: "Natural inoculado",
    descripcion:
      "El fruto se seca entero, con el grano dentro, y la fermentación se guía añadiendo microorganismos seleccionados, como levaduras. Suele asociarse a perfiles frutales e intensos."
  },
  cofermentado: {
    nombre: "Cofermentado",
    descripcion:
      "El café fermenta junto con otros ingredientes añadidos, que influyen en su perfil aromático."
  }
};
