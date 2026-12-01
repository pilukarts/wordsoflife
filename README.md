# Words of Life

Prototipo de un juego de botellas y letras para niños y adultos, en español e inglés.

## Probar en Chromebook, móvil o PC

Descarga `index.html` y ábrelo con Chrome. Todo el juego está en ese archivo, sin instalaciones ni dependencias.

El fondo tiene una elevación central que sirve de apoyo a la bola de lanzamiento; las demás bolas se acumulan a los lados.

La palabra aparece debajo de la botella, en un soporte con una casilla por letra. Una casilla está vacía. Apunta y pulsa **Lanzar letra al azar**: una bola sube desde abajo, rebota y cae con gravedad. Las letras que no corresponden al hueco permanecen en la botella y se amontonan. La letra correcta pasa a su casilla y se ilumina. Pulsa **Siguiente palabra** cuando quieras continuar.

- La botella empieza con ocho bolas para que se vea el recipiente lleno de letras desde el principio. Estas bolas son parte de la mezcla; se comprueba la letra recién lanzada.
- Las letras de lanzamiento se sortean mediante una bolsa guiada: entre una y cuatro letras distintas de la necesaria, seguidas de la correcta. Así el primer prototipo evita esperas interminables; no es un sorteo uniforme del alfabeto completo.
- Las bolas acumuladas permanecen entre las tres palabras de un nivel. El recipiente se reinicia al comenzar otro nivel. No hay derrota por llenar el recipiente en esta versión.
- 20 niveles por idioma: 24 palabras revisadas y reutilizadas, y cuatro citas de escritores y filósofos para los niveles 5, 10, 15 y 20.
- Tres formas de botella. Los niveles 1–2 no tienen obstáculos; desde el 3 hay dos plataformas de rebote, desde el 9 hay cuatro y desde el 14 hay seis.
- Ratón o dedo para apuntar y lanzar. Teclado: Tab para enfocar el tablero o botón; flechas para apuntar, espacio para lanzar en el tablero. También hay botones de dirección.
- Sin límite de tiempo, anuncios, cuentas, analítica ni peticiones de red durante el juego; las fuentes externas se abren voluntariamente.
- El progreso se guarda por idioma en este navegador mediante localStorage. Si el almacenamiento está bloqueado, se puede seguir jugando. Cambiar de archivo, navegador o dispositivo puede crear una partida distinta.

## Comprobaciones

Ejecuta `node test.cjs` con Node.js instalado. Simula los 40 niveles, comprueba que llega la letra necesaria, que las demás permanecen en la botella, que la letra acertada pasa al soporte, la física dentro de los límites, los obstáculos, el guardado y la navegación durante un lanzamiento. Las pruebas usan una simulación del navegador; queda verificar el aspecto y los controles táctiles en dispositivos reales.

## Desarrollo futuro

Probar el ritmo y la diversión antes de ampliar vocabulario, audio y contenidos. No incluye diccionario general ni paquetes nativos Android/iOS. Las futuras listas deben permitir su uso y distribución; las citas históricas se atribuyen a su autor y obra; las traducciones propias están indicadas. El propietario puede decidir la licencia del proyecto antes de distribuirlo.

## Retos literarios

Los niveles 5, 10, 15 y 20 permiten construir citas de Descartes, Machado, Cervantes y Shakespeare. Las palabras aparecen como burbujas de colores dentro de un recipiente; al tocarlas pasan a los huecos de la frase. Se puede quitar cualquier palabra o deshacer. Los niveles 15 y 20 añaden dos y cuatro palabras sobrantes. No hay límite de tiempo.

La pista conserva el comienzo correcto, retira el tramo equivocado y coloca la siguiente palabra. Cada pista o comprobación fallida resta 10 puntos de los 200 iniciales, con mínimo de 30. Las palabras repetidas son intercambiables. Al acertar se muestra la cita con puntuación, autor y enlace a la fuente. Los enlaces solo se abren si el jugador los pulsa.

Fuentes de los textos:

- Descartes, *Discurso del método*, IV: https://sourcebooks.fordham.edu/Mod/1637descartes-method-excerpts.asp
- Machado, *Campos de Castilla*, Proverbios y cantares XXIX: https://cervantesvirtual.com/portales/antonio_machado/obra-visor/poesias-completas-1158024/html/613eab1d-2c06-4d6f-bb4f-453605cb6d5c_2.html
- Cervantes, *Don Quijote*, II, 25: https://cvc.cervantes.es/literatura/conjuro_libros/introduccion.htm
- Shakespeare, *Hamlet*, IV, 5: https://www.folger.edu/explore/shakespeares-works/Hamlet/read/

El español de Descartes y Shakespeare y el inglés de Machado y Cervantes son traducciones propias para este prototipo. La puntuación y las mayúsculas se ocultan al ordenar para no revelar posiciones; se restauran al acertar. La animación decorativa respeta la preferencia de movimiento reducido.

## Pantalla ilustrada jugable

La botella, la máquina morada y Don Olé de la referencia forman la pantalla donde se juega. Las bolas, las letras, las casillas, el nivel y los puntos se actualizan en directo. El cohete lanza y las flechas apuntan. ES/EN cambia el idioma, ? abre la ayuda y el libro abre los 200 niveles. Tocar a Don Olé muestra una pista. En móvil vertical hay controles grandes debajo de la ilustración.

El escenario y los demás gráficos están incrustados en `index.html`; no requiere descargar imágenes por red. El archivo de `assets/` conserva el escenario para futuras ediciones. La botella jugable usa una forma ancha fija para coincidir con la ilustración; los obstáculos siguen aumentando según el nivel.

Validación de esta revisión: `node test.cjs` cubre los 40 niveles originales, controles de idioma, selector de niveles, puntos sin duplicación y retos de los niveles 199 y 200. La comprobación visual en navegador y dispositivos táctiles sigue pendiente por las restricciones del entorno de previsualización.

## Entrada de Don Olé

La bienvenida dura al menos catorce segundos, incluso con las imágenes en caché. Don Olé recorre la barra con seis poses de taconeo flamenco, un foco y un remate final antes de activar Jugar. El botón espera además a que las imágenes terminen de cargar. La preferencia de movimiento reducido muestra una pose quieta y conserva el tiempo de bienvenida.

## Música de Suno

La pista «¿Dónde Está mi Guitarra?» fue aportada por la propietaria como MP3 y se conserva sin cambios. Está incrustada en `index.html`, por lo que también funciona sin conexión. El archivo original se conserva en `assets/donde-esta-mi-guitarra.mp3`.

Pulsa ♫ Activar música en la bienvenida para escucharla durante la entrada de Don Olé. Si no la has silenciado, Jugar también inicia la música mediante ese toque. En el juego, el botón ♪/♫ de la cabecera permite activar o silenciar, con volumen inicial suave y repetición de la pista. La preferencia de silencio se guarda. Al ocultar la pestaña, la música se pausa. La reproducción bloqueada muestra un aviso y deja seguir jugando. Las pistas «¿Dónde Está mi Guitarra?» y «Bright Question Answer» se alternan al terminar; también puedes pasar de canción en la bienvenida.

## Canicas, Ñ y comunidad

Las bolas usan seis sprites originales de cristal con volumen. Las colisiones comparten la corrección de aspecto del dibujo; se comprueba su separación y se reserva el espacio del lanzador. Los tiros verticales tienen una leve variación física para no formar una columna en equilibrio. Se mantiene la caída y los rebotes naturales.

Don Olé es el guiri inglés de botas verdes al que llamaron así porque solo decía «¡Olé!». Aprende jugando, con el jugador y Ñ, su asistente de letras. Los diálogos de ambos son guionizados.

La bienvenida espera los recursos visuales y tiene una entrada mínima de 14 segundos (16 en 3G; 18 en 2G o ahorro de datos cuando el navegador informa de ello). El taconeo de Don Olé es más pausado y respeta movimiento reducido.

El botón ★, o la puntuación, abre el club: ranking compartido por idioma, catálogo de skins en GBP y registro opcional con apodo, contraseña y código de recuperación. Puedes jugar sin cuenta. Publicar puntos requiere una acción expresa; después se guardan los nuevos mejores resultados. El servidor conserva el mejor resultado por nivel, valida valores y limita intentos. Es una clasificación casual: no acredita partidas para torneos competitivos ni premios.

Servicio: https://wordsoflife-global-leaderboard.pilukartshop.chatgpt.site . El código del servicio y las migraciones se guardan en su repositorio de Sites. Las contraseñas se guardan con PBKDF2 y sal; los tokens de sesión y códigos de recuperación se guardan como hashes.

Las compras están deshabilitadas hasta configurar Stripe. Los precios de los productos son £0.39, £0.79, £0.99, £1.99, £2.99 y £4.99. La confirmación de compra depende del webhook firmado de Stripe; el cliente no puede concederse una skin mediante el botón. Los torneos son una opción futura y no tienen cobros ni premios habilitados.

Creación y contacto público: Maria del Pilar Rodriguez Castillejo · Pilukarts Studio · pilukartsstudio@gmail.com · https://pilukarts.github.io .

## Película de bienvenida

Jugar abre la película de 20 segundos suministrada (`assets/don-ole-intro.mp4`), con sonido original y controles. El archivo largo incluye la entrada del primer vídeo. La música se pausa durante la película. Al terminar, pulsar Saltar y jugar o Escape se entra en el juego y se restaura la preferencia musical. Si la reproducción se bloquea, los controles permiten iniciarla; si falla la carga, se puede saltar. El vídeo se descarga solo al abrirlo.

## Tarjetas con Ñ

Cada tres niveles, al pulsar Siguiente, aparece un reto opcional sin tiempo ni penalización. Se puede abrir también desde «Retos / Challenges». Hay tres dificultades guardadas localmente y 30 tarjetas originales en total, con gramática española e inglesa, traducción, orden de palabras, poesía y canciones breves en texto. El idioma sigue el del juego. Las pistas y la explicación ayudan a reintentar; Saltar o Escape continúa la partida. Ñ aparece más despacio (2 segundos) y sigue visible durante los lanzamientos hasta cambiar de palabra o nivel.
