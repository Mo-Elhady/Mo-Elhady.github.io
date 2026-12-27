import TechIcon from "./TechIcon";

interface FooterProps {
  siteUrl: string;
  techStrip: Array<{ name: string; iconUrl?: string; caption: string }>;
}

/** Footer with the poster-style tech strip + brand mark. */
export default function Footer({ siteUrl, techStrip }: FooterProps) {
  return (
    <footer className="relative border-t border-line/50 bg-deep/60">
      <div className="mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techStrip.map((t) => (
            <div key={t.name} className="hud-card flex items-center gap-3 !rounded-lg px-4 py-3">
              <TechIcon name={t.name} iconUrl={t.iconUrl} size={34} />
              <div className="leading-tight">
                <p className="font-head font-bold text-white">{t.name}</p>
                <p className="text-xs text-emerald-100/60">{t.caption}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div>
            <p className="font-head text-lg font-bold tracking-[0.2em] text-neon">CODE. DESIGN. GROW.</p>
            <p className="mt-1 text-sm text-emerald-100/60">Creating a better future, line by line.</p>
          </div>
          <div className="text-center text-xs text-emerald-100/50 lg:text-right">
            <p>
              © {new Date().getFullYear()} Mohamed Elhady — All rights reserved.
            </p>
            <a href={siteUrl} className="mt-1 inline-block text-mint/70 hover:text-neon transition-colors">
              {siteUrl}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
