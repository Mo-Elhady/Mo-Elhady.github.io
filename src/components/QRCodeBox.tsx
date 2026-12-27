"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle } from "lucide-react";

interface QRCodeBoxProps {
  url: string;
  size?: number;
  label?: string;
}

/**
 * Renders a QR code (client-side, no external service) pointing at the
 * portfolio URL configured in the site settings.
 */
export default function QRCodeBox({ url, size = 128, label = "SCAN TO CONNECT" }: QRCodeBoxProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    import("qrcode")
      .then(({ default: QR }) => QR.toDataURL(url, { width: size * 2, margin: 1, color: { dark: "#04150c", light: "#86efac" } }))
      .then((u) => alive && setDataUrl(u))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [url, size]);

  return (
    <div className="flex flex-col items-center gap-1.5" title={url}>
      <div
        className="rounded-lg border border-neon/40 bg-neon/20 p-1.5 shadow-glow-sm"
        style={{ width: size + 12 }}
      >
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={dataUrl} alt="QR code linking to the portfolio website" width={size} height={size} className="rounded-[3px]" />
        ) : failed ? (
          <div className="flex items-center justify-center text-deep" style={{ width: size, height: size }}>
            <AlertCircle className="h-6 w-6" />
          </div>
        ) : (
          <div className="animate-pulse rounded-[3px] bg-deep/60" style={{ width: size, height: size }} />
        )}
      </div>
      {label && (
        <span className="font-head text-[10px] font-bold tracking-[0.2em] text-neon">{label}</span>
      )}
    </div>
  );
}
