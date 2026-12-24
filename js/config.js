/* =====================================================================
   Kafi Experience — CONFIGURACIÓN GENERAL
   Edita este archivo para ajustar contacto, molienda y calculadora.
   ===================================================================== */
window.KAFI_CONFIG = {
  appName: "Kafi Experience",
  marca: "Kafi Wasi",
  ciudad: "Arequipa",

  /* WhatsApp
     Número en formato internacional, solo dígitos y sin "+"
     (código de país 51 seguido del número de celular).
     Mientras esté vacío, los botones abren WhatsApp con el mensaje
     ya escrito para que la persona elija el chat. */
  whatsappNumero: "",

  /* Plantillas de mensaje. Variables disponibles:
     {marca} {cafe} {peso} {precio} {formato} */
  whatsappPlantillas: {
    pedido:
      "Hola {marca}, quisiera pedir el café {cafe} (bolsa de {peso}, {precio}) {formato}. ¿Me confirman si está disponible?",
    consulta: "Hola {marca}, tengo una consulta sobre sus cafés."
  },

  /* MOLIENDA SUGERIDA POR MÉTODO — único lugar donde se define.
     La usan el recomendador, las fichas, las guías y la calculadora. */
  moliendaPorMetodo: {
    moka: {
      nombre: "Media-fina",
      detalle: "Algo más gruesa que para espresso, parecida a la sal fina."
    },
    prensa: {
      nombre: "Gruesa",
      detalle: "Partículas visibles, parecida a la sal gruesa."
    },
    v60: {
      nombre: "Media-fina",
      detalle: "Parecida al azúcar blanca."
    },
    espresso: {
      nombre: "Fina",
      detalle: "Muy fina; se ajusta según el tiempo de extracción."
    }
  },

  /* Calculadora cafetera (solo métodos por proporción) */
  calculadora: {
    metodos: ["v60", "prensa"],
    aguaMin: 100,
    aguaMax: 500,
    aguaPaso: 10,
    aguaInicial: 300,
    proporciones: [14, 15, 16, 17],
    proporcionInicial: 15
  },

  /* Clave de guardado del pasaporte en el navegador */
  storageKey: "kafi-experience:pasaporte:v1"
};
