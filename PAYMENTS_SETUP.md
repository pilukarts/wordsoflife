# Stripe: activación pendiente

La tienda está preparada con precios GBP; todavía no admite compras. No se guardan claves de Stripe en el HTML ni en Git.

## Configuración de la cuenta propietaria

1. Configurar primero las claves de prueba como variables privadas del servicio de comunidad: `STRIPE_SECRET_KEY` y `STRIPE_WEBHOOK_SECRET`. No enviarlas por chat.
2. Registrar en Stripe el endpoint `https://wordsoflife-global-leaderboard.pilukartshop.chatgpt.site/api/stripe/webhook` para `checkout.session.completed` y `charge.refunded`.
3. Comprobar un pago de prueba completo, que la skin se añada a la cuenta correcta, la repetición del mismo evento y una devolución completa.
4. Antes de activar cobros reales, confirmar datos comerciales, condiciones de venta, soporte y configuración fiscal de la cuenta. Sustituir las claves de prueba por las de producción solo cuando la propietaria lo decida.

La aplicación utiliza Stripe Checkout alojado. El precio se decide en el servidor a partir del catálogo; no se acepta un importe del cliente. La colección solo se actualiza tras un webhook firmado con estado pagado, moneda GBP e importe correcto. Una URL de éxito no concede una skin. Las devoluciones completas invalidan esa compra.

El ranking es casual: valida los límites y guarda mejores resultados declarados por el juego. No acredita partidas para torneos con premios. Los torneos siguen sin abrir, sin entradas de pago, sin apuestas ni premios económicos.

## Datos públicos autorizados

Pilukarts Studio
Maria del Pilar Rodriguez Castillejo
pilukartsstudio@gmail.com
https://pilukarts.github.io
