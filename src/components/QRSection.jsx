import { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Check, Copy, Download, Share2 } from "lucide-react";
import useCopy from "../lib/useCopy";

export default function QRSection({ config }) {
  const [url, setUrl] = useState(config.siteUrl);
  const [copied, copy] = useCopy();
  const box = useRef(null);
  useEffect(() => { if (!config.siteUrl) setUrl(window.location.origin); }, [config.siteUrl]);

  const canShare = typeof navigator !== "undefined" && !!navigator.share;
  const share = () => navigator.share({ title: config.brand, text: `${config.name}'s digital business card`, url }).catch(() => {});
  const download = () => {
    const canvas = box.current?.querySelector("canvas");
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "abdeldjalil-tech-ogx-qr.png";
    a.click();
  };

  const btn = "inline-flex items-center justify-center gap-2 rounded-xl border border-electric/25 px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-mist";

  return (
    <section className="px-5 py-14 sm:py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 rounded-3xl border border-electric/15 bg-white p-6 sm:flex-row sm:p-10">
        <div ref={box} className="shrink-0 rounded-2xl bg-white p-1 ring-1 ring-electric/20">
          <QRCodeCanvas
            value={url || "https://"} size={256} level="H" marginSize={2} fgColor="#071447"
            imageSettings={{ src: "/logo.png", width: 56, height: 56, excavate: true }}
            style={{ width: 176, height: 176 }} aria-label="QR code for this business card"
          />
        </div>
        <div className="w-full min-w-0 text-center sm:text-left">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Share this card</h2>
          <p className="mt-2 text-ink/70">Scan the code to open this page, or send the link to someone.</p>
          <p className="mt-3 truncate text-sm text-ink/50">{url}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
            <button type="button" className={btn} onClick={() => copy(url)}>
              {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Link copied" : "Copy link"}
            </button>
            {canShare && <button type="button" className={btn} onClick={share}><Share2 size={16} />Share</button>}
            <button type="button" className={btn} onClick={download}><Download size={16} />Save QR image</button>
          </div>
        </div>
      </div>
    </section>
  );
}
