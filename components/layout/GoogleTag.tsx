"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";

const GTAG_ID = "GTM-K979XG5J";
const ADS_ID = "AW-18603859974";
const ADS_CONVERSION = `${ADS_ID}/CdplCL2Z9sMdEIbAgadF`;
const KEY = "ibbe-cookie-consent";

type Choice = "granted" | "denied" | null;

// Só carrega a tag do Google (Ads) depois do aceite do visitante (LGPD).
export function GoogleTag() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "granted" || saved === "denied") setChoice(saved);
    setReady(true);
  }, []);

  function decide(value: "granted" | "denied") {
    localStorage.setItem(KEY, value);
    setChoice(value);
  }

  if (!ready) return null;

  return (
    <>
      {choice === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GTAG_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-tag" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GTAG_ID}');
gtag('config', '${ADS_ID}');
gtag('event', 'conversion', {'send_to': '${ADS_CONVERSION}'});`}
          </Script>
        </>
      )}
      {choice === null && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-xl bg-marinho p-4 text-sm text-branco shadow-lg sm:left-4 sm:right-auto"
        >
          <p>
            Usamos cookies do Google para medir o alcance dos nossos anúncios. Você pode recusar sem perder nada no
            site.{" "}
            <Link href="/privacidade#cookies" className="underline">
              Saiba mais
            </Link>
            .
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => decide("granted")}
              className="rounded-lg bg-cobalto px-4 py-2 font-medium text-branco"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={() => decide("denied")}
              className="rounded-lg border border-branco/40 px-4 py-2 font-medium"
            >
              Recusar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
