/* =====================================================================
   REGLAS DEL RECOMENDADOR — "Encuentra tu café ideal".
   Separadas del catálogo para poder ajustarlas sin tocar las fichas.
   ===================================================================== */
window.KAFI_DATA = window.KAFI_DATA || {};

window.KAFI_DATA.reglas = {
  /* Paso 1: cada sabor apunta a una variedad (id del catálogo). */
  sabores: [
    { id: "chocolate", nombre: "Chocolate y frutos secos", descripcion: "Cacao, nueces, almendras.", cafe: "tabi" },
    { id: "florales-dulces", nombre: "Florales y dulces", descripcion: "Flores con final a caramelo.", cafe: "gesha-rojo" },
    { id: "frutales", nombre: "Frutales", descripcion: "Fruta fresca o deshidratada.", cafe: "oroazteca" },
    { id: "especiados", nombre: "Especiados", descripcion: "Canela y notas cálidas.", cafe: "pacamara" },
    { id: "florales-citricos", nombre: "Florales y cítricos", descripcion: "Flores con un toque fresco.", cafe: "sydra" }
  ],

  /* Paso 3: nivel de experiencia */
  experiencias: [
    {
      id: "principiante",
      nombre: "Principiante",
      descripcion: "Estoy empezando con el café de especialidad.",
      consejo: "Sigue la receta base de la guía y cambia una sola cosa a la vez."
    },
    {
      id: "intermedio",
      nombre: "Intermedio",
      descripcion: "Preparo café en casa con cierta frecuencia.",
      consejo: "Prueba proporciones entre 1:15 y 1:16 en la calculadora y compara el cuerpo de la taza."
    },
    {
      id: "avanzado",
      nombre: "Avanzado",
      descripcion: "Ajusto molienda, temperatura y tiempos.",
      consejo: "Ajusta molienda y temperatura para resaltar las notas, y anota tus resultados en el pasaporte."
    }
  ],

  /* Desempate cuando se eligen varios sabores: se ordenan las variedades
     coincidentes según esta lista. La primera es la recomendación
     principal y la segunda, la alternativa. Nunca se elige al azar. */
  prioridadPorExperiencia: {
    principiante: ["tabi", "gesha-rojo", "pacamara", "oroazteca", "sydra"],
    intermedio: ["gesha-rojo", "pacamara", "tabi", "oroazteca", "sydra"],
    avanzado: ["sydra", "oroazteca", "gesha-rojo", "pacamara", "tabi"]
  },
  motivoPrioridad: {
    principiante: "Como estás empezando, damos prioridad a los cafés de proceso lavado, de perfil más fácil de reconocer.",
    intermedio: "Para tu nivel, damos prioridad a los lavados más aromáticos antes que a los procesos experimentales.",
    avanzado: "Con tu experiencia, damos prioridad a los procesos menos convencionales (cofermentado y natural inoculado)."
  },

  /* Alternativa cuando se elige un solo sabor (basada en notas compartidas). */
  alternativas: {
    tabi: { cafe: "oroazteca", motivo: "también tiene notas de frutos secos (almendras)." },
    "gesha-rojo": { cafe: "sydra", motivo: "también tiene notas de jazmín." },
    oroazteca: { cafe: "pacamara", motivo: "también tiene un lado frutal (aguaymanto)." },
    pacamara: { cafe: "sydra", motivo: "también tiene notas de canela." },
    sydra: { cafe: "gesha-rojo", motivo: "también tiene notas de jazmín." }
  }
};
