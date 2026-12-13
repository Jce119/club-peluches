# Club de los peluches

Juego educativo en catalán, castellano e inglés para niños de unos 6–7 años: números, lectura, escritura e inglés, con peluches que se visten, tienda, armario, sobres de pegatinas, colecciones y trofeos.

Se publica con GitHub Pages desde la rama `main`: https://jce119.github.io/club-peluches/

## Estructura

| Carpeta / archivo | Qué es |
|---|---|
| `src/top.html` | Cabecera y estilos |
| `src/data.js` | Textos en 3 idiomas, vocabulario, juegos, colecciones, estado y su carga segura |
| `src/plush.js` | Personajes y complementos (SVG) |
| `src/app.js` | Pantallas, generadores de ejercicios, motor de juego, premios, voz |
| `src/sw.js` | Plantilla del service worker (uso sin conexión) |
| `voz/a-es.json`, `voz/a-ca.json`, `voz/a-en.json` | Clips de voz (MP3 en base64, clave = huella del texto) |
| `fonts/` | Fuentes Andika y Fredoka (licencia SIL OFL) |
| `tools/` | Montaje, pruebas y generador de voces |
| `index.html`, `sw.js`, `a-XX.<huella>.json` | **Generados** por `tools/build.py`: no editarlos a mano |

## Cambiar algo

```bash
# 1. editar src/…
python3 tools/build.py          # monta index.html, sw.js y las voces con huella
node tools/test-gen.js          # pruebas: ejercicios, opciones, cuentas, clips, premios, carga segura
# 2. si las pruebas dicen CLIPS_QUE_FALTAN (frases nuevas):
python3 tools/voces.py && python3 tools/build.py && node tools/test-gen.js
# 3. subir a main: GitHub Pages publica solo
```

`tools/voces.py` necesita `kokoro-onnx`, `piper-tts`, `soundfile`, `ffmpeg` y los modelos (ver el comentario del script). Solo genera las frases nuevas; las existentes no cambian.

## Datos de la niña

Todo se guarda solo en el aparato (almacenamiento del navegador e IndexedDB para la voz grabada). No se envía nada a ningún servidor. Desde la Zona de familia se puede guardar y cargar una copia en archivo.

## Dibujos para pintar
Las láminas de `dib/` son ilustraciones de [Openclipart](https://openclipart.org) (dominio público, CC0), normalizadas a 1600×1200 con líneas reforzadas para que el relleno no se escape; `dib/th/` son las miniaturas.
