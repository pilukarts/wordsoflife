# Words of Life

Prototipo de un juego de burbujas y vocabulario para niños y adultos. Elige español o inglés, selecciona la letra que falta, apunta al hueco y lanza. Cada quinto nivel propone ordenar una frase original.

## Probar en Chromebook, móvil o PC

Descarga `index.html` y ábrelo con Chrome. El juego está contenido en ese único archivo: no necesita instalar paquetes, crear cuentas ni conectarse a un servidor. También puede alojarse en cualquier servicio de páginas estáticas.

- 20 niveles por idioma; 24 palabras revisadas por idioma, reutilizadas entre niveles, y cuatro frases originales por idioma.
- Ratón y pantalla táctil: apunta y toca el tablero para lanzar. También puedes usar el botón Lanzar.
- Teclado: Tab para elegir una letra y enfocar el tablero; flechas izquierda/derecha para apuntar y espacio para lanzar.
- Tres recipientes con paredes que reflejan los disparos. Los niveles 1–2 son sencillos; desde el nivel 3 hay plataformas de rebote, desde el 9 hay cuatro y desde el 14 hay seis. La guía de trayectoria se acorta al avanzar. Las letras completadas permanecen hasta pulsar Siguiente palabra.
- Sin límite de tiempo. Todos los niveles están disponibles para explorar.
- El progreso y la mejor puntuación se guardan con localStorage, por idioma y solo en ese navegador. Si el almacenamiento está bloqueado, se puede seguir jugando. Abrir el archivo en otra ubicación u otro dispositivo puede crear una partida distinta.
- Sin anuncios, analítica, bibliotecas externas ni peticiones de red.

## Comprobaciones

Con Node.js instalado, ejecuta `node test.cjs`. Comprueba que se pueden terminar los 20 niveles de ambos idiomas, las trayectorias de los disparos, las frases, los errores, el guardado y el cambio de nivel durante un disparo. Estas pruebas usan una simulación del navegador y no sustituyen las pruebas visuales y táctiles en dispositivos reales.

## Próximos pasos

Esta versión comprueba la mecánica de completar una palabra con una burbuja. Todavía no incluye el tablero completo de letras conectadas tipo Puzzle Bobble, un diccionario general, audio ni paquetes nativos Android/iOS. Conviene probar la diversión y la facilidad de uso antes de ampliar el contenido y preparar las versiones de las tiendas. Las futuras listas de vocabulario deben permitir su uso y distribución; las frases actuales son originales.

No se ha añadido una licencia general al repositorio: su propietario puede decidirla antes de distribuir el proyecto.
