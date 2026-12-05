/*
  CATÁLOGO DE PRODUCTOS
  ---------------------
  Cada producto es un objeto. Para añadir uno, copia un bloque y cambia los datos.
  - tienda: "Amazon", "Walmart", "Target", "Best Buy", "eBay", "Etsy", "Temu", "AliExpress", "Home Depot" o "Lowe’s"
  - imagenes: lista de URLs de las fotos que te da la tienda o su API/feed.
              Si la dejas vacía [], la web dibuja una imagen provisional.
  - tituloEn: (opcional) el título en inglés. Si falta, la versión inglesa muestra el título en español.
  - enlace:   TU enlace de afiliado (con tu tag/ID de seguimiento).
  - precio / precioAnterior: en dólares (USD). precioAnterior es opcional (para mostrar el descuento).
  - actualizado: fecha en que comprobaste el precio (Amazon exige mostrarla).
  - marca:      (opcional) marca del producto, para «Agrupar por marca».
  - tipo:       (opcional) tipo de oferta propio, p. ej. "Cupón", "Liquidación", "Envío gratis".
                Si falta, se deduce: por tiempo limitado, gran rebaja (40 % o más), rebaja o precio normal.
  - historial:  (opcional) precios pasados para la gráfica: [["AAAA-MM-DD", precio], ...] del más antiguo al más reciente.
                importar-feed.js lo va completando solo cada vez que se ejecuta (guarda hasta 180 días).
                Con él la web muestra «precio más bajo en 90 días» y avisa de descuentos dudosos
                (cuando el «precio antes» no aparece en el historial).
  - cupon:      (opcional) "Cupón de $10 al pagar" o { codigo: "AHORRA10", texto: "10 % extra con el código" }
  - prime:      (opcional) true si la oferta es solo para miembros de Amazon Prime.
  - reclamado:  (opcional) 0–100, % de unidades ya vendidas en una oferta relámpago.
  - errorPrecio:(opcional) true si parece un error de precio de la tienda (también se marca solo con 70 % o más).
  - verificado: (opcional) true si comprobaste a mano precio y tienda -> etiqueta «Verificada».
  - publicado:  (opcional) "AAAA-MM-DD" en que añadiste la oferta -> etiqueta «Nueva» durante 2 días.
  - termina:    (opcional) "AAAA-MM-DD" (o "AAAA-MM-DDTHH:MM") en que acaba la oferta -> «Termina en…».
                Pasada esa fecha, la oferta deja de mostrarse sola.

  Catálogo piloto: enlaces directos a las tiendas, no afiliados.
  Los precios son observaciones de la fecha indicada, no precios en vivo.
  Solo añade historial cuando tengas una fuente que autorice su uso.
*/
import type { ProductoBase } from "@/lib/tipos";

export const PRODUCTOS: ProductoBase[] = [
  {
    id: "walmart-11381274874",
    titulo: "Mouse inalámbrico Logitech Advanced 2, negro",
    tituloEn: "Logitech Advanced Wireless Mouse 2, black",
    tienda: "Walmart",
    categoria: "Electrónica",
    marca: "Logitech",
    precio: 19.97,
    precioAnterior: 24.88,
    imagenes: [],
    enlace: "https://www.walmart.com/ip/Logitech-Advanced-Wireless-Mouse-2/11381274874",
    actualizado: "2026-12-05",
    verificado: true
  },
  {
    id: "bestbuy-jj8586438h",
    titulo: "Hub USB-C Anker 555 de 8 puertos, gris",
    tituloEn: "Anker 555 8-in-1 USB-C hub, gray",
    tienda: "Best Buy",
    categoria: "Electrónica",
    marca: "Anker",
    precio: 49.99,
    imagenes: [],
    enlace: "https://www.bestbuy.com/product/anker-555-usb-c-hub-8-in-1-with-85w-power-delivery-4k-60hz-hdmi-port-10gbps-usb-c-and-2-a-data-ports-gray/JJ8586438H",
    actualizado: "2026-12-05",
    verificado: true
  }
];
