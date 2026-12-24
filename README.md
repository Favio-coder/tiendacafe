# Kafi Experience

Web app para clientes de **Kafi Wasi** (Arequipa): elegir un café, conocer su origen, prepararlo en casa y llevar un pasaporte de cafés probados.

- Gratis, sin instalación ni inicio de sesión. Se abre desde un enlace o un QR.
- Sitio estático: HTML, CSS y JavaScript sin dependencias ni compilación.
- Funciona en cualquier hosting estático (GitHub Pages, Netlify, Cloudflare Pages, Vercel, un servidor propio) y también abriendo `index.html` directamente.

## Antes de publicar

1. **Número de WhatsApp**: abre `js/config.js` y completa `whatsappNumero` con solo dígitos, código de país incluido (51 + número de celular). Mientras esté vacío, los botones abren WhatsApp con el mensaje ya escrito para que el cliente elija el chat.
2. Revisa los valores de molienda y de las guías (ver abajo). Son orientativos y conviene que el equipo de Kafi Wasi los valide.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| WhatsApp, plantillas de mensaje, **molienda por método**, rango de la calculadora | `js/config.js` |
| Variedades, productores, regiones, procesos, precio y presentación | `js/data/catalogo.js` |
| Reglas del recomendador (sabor → variedad, desempates, alternativas) | `js/data/reglas.js` |
| Métodos y guías de preparación (cantidades, pasos, tiempos) | `js/data/guias.js` |
| Colores y estilos | `css/styles.css` |

La molienda sugerida se define **solo** en `config.js` (`moliendaPorMetodo`). La usan el recomendador, las fichas, las guías y la calculadora.

### Cómo recomienda

- Cada sabor apunta a una variedad: chocolate/frutos secos → Tabi, florales y dulces → Gesha Rojo, frutales → Oroazteca, especiados → Pacamara, florales y cítricos → Sydra.
- Si se eligen varios sabores, las variedades que coinciden se ordenan según `prioridadPorExperiencia`. La primera es la recomendación principal y la segunda, la alternativa. Nunca se elige al azar.
- Si se elige un solo sabor, la alternativa sale de `alternativas`, que relaciona variedades con notas en común.

## Enlaces para QR

Cada variedad tiene su propia ruta. Reemplaza `https://TU-DOMINIO/` por la dirección donde publiques la app:

| Variedad | Enlace |
|---|---|
| Tabi | `https://TU-DOMINIO/#/cafe/tabi` |
| Gesha Rojo | `https://TU-DOMINIO/#/cafe/gesha-rojo` |
| Pacamara | `https://TU-DOMINIO/#/cafe/pacamara` |
| Oroazteca | `https://TU-DOMINIO/#/cafe/oroazteca` |
| Sydra | `https://TU-DOMINIO/#/cafe/sydra` |

También funciona `https://TU-DOMINIO/?cafe=tabi`, por si algún generador de QR tiene problemas con el símbolo `#`. En cada ficha, el botón **Compartir ficha** copia su enlace.

Otras rutas: `#/encuentra`, `#/catalogo`, `#/origen`, `#/guias`, `#/guias/v60` (también `moka`, `prensa` y `espresso`), `#/calculadora` y `#/pasaporte`.

## Pasaporte

Se guarda en el `localStorage` del navegador (clave `kafi-experience:pasaporte:v1`). Los datos se conservan al recargar en el mismo navegador y dispositivo, y no se envían a ningún servidor.

## Imágenes

Las ilustraciones son SVG genéricos y referenciales, generados en `js/illustrations.js`. No hay logotipos ni fotografías de productores. Si Kafi Wasi tiene fotos propias autorizadas, pueden reemplazar las funciones `cafe()` y `region()` de ese archivo.
