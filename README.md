# Words of Life

Prototipo de un juego de botellas y letras para niños y adultos, en español e inglés.

## Probar en Chromebook, móvil o PC

Descarga `index.html` y ábrelo con Chrome. Todo el juego está en ese archivo, sin instalaciones ni dependencias.

El fondo tiene una elevación central que sirve de apoyo a la bola de lanzamiento; las demás bolas se acumulan a los lados.

La palabra aparece debajo de la botella, en un soporte con una casilla por letra. Una casilla está vacía. Apunta y pulsa **Lanzar letra al azar**: una bola sube desde abajo, rebota y cae con gravedad. Las letras que no corresponden al hueco permanecen en la botella y se amontonan. La letra correcta pasa a su casilla y se ilumina. Pulsa **Siguiente palabra** cuando quieras continuar.

- La botella empieza con ocho bolas para que se vea el recipiente lleno de letras desde el principio. Estas bolas son parte de la mezcla; se comprueba la letra recién lanzada.
- Las letras de lanzamiento se sortean mediante una bolsa guiada: entre una y cuatro letras distintas de la necesaria, seguidas de la correcta. Así el primer prototipo evita esperas interminables; no es un sorteo uniforme del alfabeto completo.
- Las bolas acumuladas permanecen entre las tres palabras de un nivel. El recipiente se reinicia al comenzar otro nivel. No hay derrota por llenar el recipiente en esta versión.
- 20 niveles por idioma: 24 palabras revisadas y reutilizadas, y cuatro frases originales para los niveles 5, 10, 15 y 20.
- Tres formas de botella. Los niveles 1–2 no tienen obstáculos; desde el 3 hay dos plataformas de rebote, desde el 9 hay cuatro y desde el 14 hay seis.
- Ratón o dedo para apuntar y lanzar. Teclado: Tab para enfocar el tablero o botón; flechas para apuntar, espacio para lanzar en el tablero. También hay botones de dirección.
- Sin límite de tiempo, anuncios, cuentas, analítica ni peticiones de red.
- El progreso se guarda por idioma en este navegador mediante localStorage. Si el almacenamiento está bloqueado, se puede seguir jugando. Cambiar de archivo, navegador o dispositivo puede crear una partida distinta.

## Comprobaciones

Ejecuta `node test.cjs` con Node.js instalado. Simula los 40 niveles, comprueba que llega la letra necesaria, que las demás permanecen en la botella, que la letra acertada pasa al soporte, la física dentro de los límites, los obstáculos, el guardado y la navegación durante un lanzamiento. Las pruebas usan una simulación del navegador; queda verificar el aspecto y los controles táctiles en dispositivos reales.

## Desarrollo futuro

Probar el ritmo y la diversión antes de ampliar vocabulario, audio y contenidos. No incluye diccionario general ni paquetes nativos Android/iOS. Las futuras listas deben permitir su uso y distribución; las frases actuales son originales. El propietario puede decidir la licencia del proyecto antes de distribuirlo.
