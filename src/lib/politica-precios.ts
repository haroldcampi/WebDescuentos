/* Walmart Affiliates §3(a): no rastreo, historial ni alertas de precios de Walmart.
   Se comparte con el importador CSV para no guardar esas observaciones. */
type Oferta = { tienda: string; enlace?: string };

export function permiteHistorial(oferta: Oferta): boolean {
  if (/^wal[\s-]*mart(?:\b|_)/i.test(oferta.tienda.trim())) return false;
  if (oferta.enlace) {
    try {
      const host = new URL(oferta.enlace).hostname.toLowerCase().replace(/\.$/, "");
      if (host === "walmart.com" || host.endsWith(".walmart.com")) return false;
    } catch { /* La validación del enlace corresponde al catálogo. */ }
  }
  return true;
}

export function permiteAlertas(oferta: Oferta & { sinPrecio?: boolean }): boolean {
  return !oferta.sinPrecio && permiteHistorial(oferta);
}
