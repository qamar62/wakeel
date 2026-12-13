"use client";

import Script from "next/script";
import { useEffect } from "react";
import { captureAttribution, trackContact } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID; // G-XXXXXXX
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID; // AW-XXXXXXXXX
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

// Loads GA4, Google Ads and the Meta Pixel when their IDs are set, records where the
// visitor came from, and reports clicks on WhatsApp, email and phone links.
export function Analytics() {
  useEffect(() => {
    captureAttribution();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      const page = location.pathname;
      if (href.startsWith("https://wa.me/")) trackContact("whatsapp", page);
      else if (href.startsWith("mailto:")) trackContact("email", page);
      else if (href.startsWith("tel:")) trackContact("phone", page);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  const tagId = GA_ID || ADS_ID;
  return (
    <>
      {tagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${
              GA_ID ? `gtag('config','${GA_ID}');` : ""
            }${ADS_ID ? `gtag('config','${ADS_ID}');` : ""}`}
          </Script>
        </>
      )}
      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
