import assert from "node:assert/strict";
import test from "node:test";
import { permiteAlertas, permiteHistorial } from "../src/lib/politica-precios.ts";

test("Walmart no participa en historial ni alertas, por tienda o por dominio", () => {
  for (const tienda of ["Walmart", " walmart US ", "Wal-Mart Marketplace", "Walmart_US"]) {
    assert.equal(permiteHistorial({ tienda, enlace: "https://tracking.example/producto" }), false);
    assert.equal(permiteAlertas({ tienda }), false);
  }
  for (const host of ["walmart.com", "www.walmart.com", "goto.walmart.com", "WALMART.COM."]) {
    const oferta = { tienda: "Vendedor tercero", enlace: "https://" + host + "/ip/123" };
    assert.equal(permiteHistorial(oferta), false);
    assert.equal(permiteAlertas(oferta), false);
  }
});

test("otras tiendas conservan sus funciones; un precio oculto no activa alertas", () => {
  const oferta = { tienda: "Best Buy", enlace: "https://www.bestbuy.com/product/hub" };
  assert.equal(permiteHistorial(oferta), true);
  assert.equal(permiteAlertas(oferta), true);
  assert.equal(permiteAlertas({ ...oferta, sinPrecio: true }), false);
  assert.equal(permiteHistorial({ tienda: "Otra", enlace: "https://walmart.com.example.test/123" }), true);
});
