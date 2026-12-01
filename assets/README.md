# Illustrated stage

`arcade-stage.webp` is the background plate for the playable screen. A copy is embedded in `index.html`, so the game still works offline from that single file.

The plate was edited from the owner's supplied Words of Life reference. The glass bottle, cork, purple machine, logo, neon stage and Don Olé remain in their reference positions. Balls, aiming dots, word tiles, clue text, level number and score were removed from the plate because the game draws or updates those elements live.

The canvas uses the bottle's illustrated bounds. Its vertical drawing correction keeps marbles round on the wide glass area. Native labelled buttons sit over the illustrated controls. On portrait phones, extra full-sized controls appear below the scene.

Editing brief: preserve the reference composition and character; remove all balls and the aiming trajectory; remove the M A ? tiles; clear the clue, level and score text while retaining their capsules; keep the ES/EN, help, book, arrow and rocket artwork unchanged. The resulting plate was encoded as WebP for offline delivery.

`don-ole-flamenco.webp` is a 3-column by 2-row transparent sprite sheet for the eight-second welcome entrance. Six equal cells contain heel stamps, alternating lifted boots, a cape turn and a raised-arm finale. It was generated from the owner's reference mascot, preserving the red O, hat, gloves, cape and green boots, then encoded as WebP. The complete sheet is embedded once in index.html and reused as the CSS background.

`donde-esta-mi-guitarra.mp3` is the exact 60-second stereo MP3 supplied by the owner, titled «¿Dónde Está mi Guitarra?», created by the owner with Suno. Its bytes are preserved and embedded once in index.html. Source shared by the owner: https://suno.com/s/FmbM10orQoUKq4SL . Other shared songs, not yet integrated: https://suno.com/s/LpjsnGQUHbLgCEo0 and https://suno.com/s/Hk1DWC19ozsNUwdt .

`glass-marbles.webp` is an original 3×2 sprite atlas of six volumetric crystal marbles, generated for this game. The supplied screenshot and the request for greater volume informed the brief; no proprietary game artwork is copied. Letters are drawn live over the spheres.

`bright-question-answer.mp3` is the exact second MP3 supplied by the owner and is embedded once in the offline HTML. The two supplied songs alternate.

`enye-helper.png` is the golden Ñ companion cut out and redrawn from the owner's supplied reference. It is embedded in index.html. On a wrong letter or a hint, Ñ flies from Don Olé's central hole to her hint position; reduced motion uses a static appearance. Don Olé remains the muddled English visitor in green boots, learning with the player and Ñ.
