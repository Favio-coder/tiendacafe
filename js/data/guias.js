/* =====================================================================
   MÉTODOS Y GUÍAS DE PREPARACIÓN
   Valores ORIENTATIVOS de referencia general; no son recetas oficiales.
   La molienda de cada método se toma de config.js (moliendaPorMetodo).
   "seg" (opcional) marca el segundo en que empieza un paso: el
   cronómetro de la guía resalta ese paso cuando llega el momento.
   ===================================================================== */
window.KAFI_DATA = window.KAFI_DATA || {};

window.KAFI_DATA.metodos = [
  { id: "moka", nombre: "Cafetera italiana", enFrase: "cafetera italiana", icono: "moka" },
  { id: "prensa", nombre: "Prensa francesa", enFrase: "prensa francesa", icono: "prensa" },
  { id: "v60", nombre: "V60", enFrase: "V60", icono: "v60" },
  { id: "espresso", nombre: "Espresso", enFrase: "espresso", icono: "espresso" }
];

window.KAFI_DATA.guias = {
  aviso:
    "Valores orientativos de referencia general, no son una receta oficial de Kafi Wasi. Ajústalos según tu equipo y tu gusto.",

  v60: {
    resumen: "Filtrado a mano: taza limpia y aromática.",
    usaProporcion: true,
    tiempoTotal: "2:30–3:30 min",
    receta: [
      { k: "Café", v: "20 g" },
      { k: "Agua", v: "300 ml" },
      { k: "Proporción", v: "1:15" },
      { k: "Temperatura", v: "92–96 °C" }
    ],
    equipo: ["Gotero V60 y filtro de papel", "Hervidor (ideal de pico fino)", "Balanza", "Taza o jarra"],
    pasos: [
      { titulo: "Prepara el filtro", detalle: "Coloca el filtro, enjuágalo con agua caliente y desecha esa agua." },
      { titulo: "Agrega el café", detalle: "Pon 20 g de café molido y nivela la superficie con un toque suave." },
      { titulo: "Pre-infusión", detalle: "Vierte unos 40 ml de agua para mojar todo el café y espera.", seg: 0, tiempo: "0:00–0:40" },
      { titulo: "Primer vertido", detalle: "Vierte en espiral lenta, del centro hacia afuera, hasta 180 ml.", seg: 40, tiempo: "0:40–1:15" },
      { titulo: "Segundo vertido", detalle: "Completa hasta 300 ml con un flujo constante.", seg: 75, tiempo: "1:15–1:45" },
      { titulo: "Drenado y servido", detalle: "Deja que termine de filtrar, retira el gotero y sirve.", seg: 105, tiempo: "1:45–3:00" }
    ],
    ajustes: [
      "Si sabe amargo o seco, prueba una molienda un poco más gruesa.",
      "Si sabe ácido o aguado, prueba una molienda un poco más fina."
    ]
  },

  prensa: {
    resumen: "Inmersión: taza con más cuerpo, sin filtro de papel.",
    usaProporcion: true,
    tiempoTotal: "4 min",
    receta: [
      { k: "Café", v: "20 g" },
      { k: "Agua", v: "300 ml" },
      { k: "Proporción", v: "1:15" },
      { k: "Temperatura", v: "93–96 °C" }
    ],
    equipo: ["Prensa francesa", "Hervidor", "Balanza", "Cuchara"],
    pasos: [
      { titulo: "Precalienta", detalle: "Enjuaga la prensa con agua caliente y descártala." },
      { titulo: "Agrega el café", detalle: "Pon 20 g de café de molienda gruesa." },
      { titulo: "Vierte el agua", detalle: "Vierte los 300 ml de forma pareja para mojar todo el café.", seg: 0, tiempo: "0:00" },
      { titulo: "Remueve y tapa", detalle: "Remueve suavemente 2 o 3 veces y coloca la tapa sin bajar el émbolo.", seg: 30, tiempo: "0:30" },
      { titulo: "Espera", detalle: "Deja reposar hasta completar los 4 minutos.", seg: 45, tiempo: "0:45–4:00" },
      { titulo: "Presiona y sirve", detalle: "Baja el émbolo despacio y sirve de inmediato para que no siga extrayendo.", seg: 240, tiempo: "4:00" }
    ],
    ajustes: [
      "Si sabe amargo, reduce el tiempo de reposo o usa una molienda más gruesa.",
      "Si sabe débil, prueba una proporción 1:14 o extiende un poco el reposo."
    ]
  },

  moka: {
    resumen: "En la cocina: café intenso y concentrado.",
    usaProporcion: false,
    tiempoTotal: "4–6 min",
    receta: [
      { k: "Café", v: "Filtro lleno al ras, sin compactar" },
      { k: "Agua", v: "Caliente, hasta justo debajo de la válvula" },
      { k: "Fuego", v: "Medio-bajo" }
    ],
    equipo: ["Cafetera italiana (moka)", "Hervidor", "Cuchara", "Paño de cocina"],
    pasos: [
      { titulo: "Calienta el agua", detalle: "Usar agua ya caliente acorta el tiempo al fuego y evita sabores a quemado." },
      { titulo: "Llena la base", detalle: "Vierte el agua hasta justo debajo de la válvula de seguridad." },
      { titulo: "Llena el filtro", detalle: "Agrega el café hasta el borde y nivélalo sin presionar." },
      { titulo: "Arma la cafetera", detalle: "Enrosca la parte superior usando un paño: la base estará caliente." },
      { titulo: "Al fuego", detalle: "Fuego medio-bajo y con la tapa abierta para observar la salida del café.", seg: 0, tiempo: "0:00" },
      { titulo: "Retira a tiempo", detalle: "Cuando el café se aclare o empiece a burbujear, retírala del fuego.", tiempo: "3:00–5:00 aprox." },
      { titulo: "Corta la extracción", detalle: "Enfría la base con un paño húmedo o bajo el chorro de agua fría y sirve." }
    ],
    ajustes: [
      "Si sabe quemado o muy amargo, baja el fuego y retírala antes.",
      "No compactes el café: dificulta el paso del agua."
    ]
  },

  espresso: {
    resumen: "Bajo presión: bebida corta, intensa y con crema.",
    usaProporcion: false,
    tiempoTotal: "25–30 s de extracción",
    receta: [
      { k: "Café", v: "18 g (canasta doble)" },
      { k: "En taza", v: "36 g de bebida (1:2)" },
      { k: "Extracción", v: "25–30 s" },
      { k: "Temperatura", v: "90–94 °C" }
    ],
    equipo: ["Máquina de espresso", "Molino apto para espresso", "Tamper", "Balanza"],
    pasos: [
      { titulo: "Purga", detalle: "Deja correr agua por el grupo unos segundos." },
      { titulo: "Dosifica", detalle: "Pon 18 g de café en el portafiltro limpio y seco." },
      { titulo: "Distribuye y compacta", detalle: "Nivela el café y compáctalo de forma pareja y firme." },
      { titulo: "Extrae", detalle: "Inserta el portafiltro, inicia y detén al llegar a unos 36 g en la taza.", seg: 0, tiempo: "0–30 s" },
      { titulo: "Prueba y ajusta", detalle: "Prueba la bebida y ajusta la molienda para el siguiente shot." }
    ],
    ajustes: [
      "Si sale en menos de 20 s o sabe ácido, muele más fino.",
      "Si tarda más de 35 s o sabe amargo, muele más grueso."
    ]
  }
};
