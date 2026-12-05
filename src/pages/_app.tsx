import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import Head from "next/head";
import { reloj } from "@/lib/catalogo";
import { useI18n } from "@/lib/store";
import { AvisoCookies } from "@/components/AvisoCookies";
import "@/styles/globals.css";

/* Fuente servida desde la propia web (next/font la descarga al compilar): sin peticiones a Google Fonts,
   con display: swap y una fuente de respaldo ajustada al mismo tamaño para que el texto no salte al cambiar */
const fuente = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", adjustFontFallback: true, variable: "--font-inter" });

// Antes del primer render, el reloj del catálogo se pone en la hora con la que se generó el HTML (ver catalogo.ts)
let relojFijado = false;

export default function App({ Component, pageProps }: AppProps) {
  // En el servidor se toma en cada petición (en desarrollo el proceso vive días); en el navegador, solo la primera vez
  if (typeof pageProps.generado === "number" && (typeof window === "undefined" || !relojFijado)) { reloj.ahora = pageProps.generado; relojFijado = true; }
  const { t } = useI18n();
  return <>
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <title>{t("meta.title")}</title>
      <meta name="description" content={t("meta.desc")} />
    </Head>
    <AvisoCookies />
    <div className={fuente.variable + " font-sans"}>
      <Component {...pageProps} />
    </div>
  </>;
}
