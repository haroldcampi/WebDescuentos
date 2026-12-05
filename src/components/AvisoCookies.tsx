/* Panel informativo «Tus opciones de privacidad». Sin redes de anuncios activas
   no se pide consentimiento de publicidad al entrar. */
import { Cookie, X } from "lucide-react";
import { useApp, useI18n } from "@/lib/store";

export function AvisoCookies() {
  const { t } = useI18n();
  const panel = useApp((s) => s.panelCookies);
  if (!panel) return null;
  return (
    <section role="dialog" aria-modal="false" aria-labelledby="cookies-titulo"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl animate-[entrar_.26s_var(--ease-brand)_both] rounded-2xl border border-slate-200 bg-card p-4 shadow-xl sm:p-5">
      <button type="button" aria-label={t("sheet.close")} onClick={() => useApp.setState({ panelCookies: false })}
        className="absolute right-3 top-2.5 grid size-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"><X className="size-4" aria-hidden="true" /></button>
      <h2 id="cookies-titulo" className="flex items-center gap-2 pr-8 text-sm font-bold text-slate-900">
        <Cookie className="size-4 text-acento" aria-hidden="true" />{t("ck.choices")}
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
        {t("ck.text")}{" "}
        <a className="font-semibold text-acento underline-offset-4 hover:underline" href="cookies">{t("legal.cookies")}</a>
        {" · "}
        <a className="font-semibold text-acento underline-offset-4 hover:underline" href="privacidad">{t("legal.privacy")}</a>
      </p>
    </section>
  );
}
