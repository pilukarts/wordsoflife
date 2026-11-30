# Illustrated stage

`arcade-stage.webp` is the background plate for the playable screen. A copy is embedded in `index.html`, so the game still works offline from that single file.

The plate was edited from the owner's supplied Words of Life reference. The glass bottle, cork, purple machine, logo, neon stage and Don Olé remain in their reference positions. Balls, aiming dots, word tiles, clue text, level number and score were removed from the plate because the game draws or updates those elements live.

The canvas uses the bottle's illustrated bounds. Its vertical drawing correction keeps marbles round on the wide glass area. Native labelled buttons sit over the illustrated controls. On portrait phones, extra full-sized controls appear below the scene.

Editing brief: preserve the reference composition and character; remove all balls and the aiming trajectory; remove the M A ? tiles; clear the clue, level and score text while retaining their capsules; keep the ES/EN, help, book, arrow and rocket artwork unchanged. The resulting plate was encoded as WebP for offline delivery.

`don-ole-flamenco.webp` is a 3-column by 2-row transparent sprite sheet for the eight-second welcome entrance. Six equal cells contain heel stamps, alternating lifted boots, a cape turn and a raised-arm finale. It was generated from the owner's reference mascot, preserving the red O, hat, gloves, cape and green boots, then encoded as WebP. The complete sheet is embedded once in index.html and reused as the CSS background.
