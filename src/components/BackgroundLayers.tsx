/** Fixed decorative background: grid + circuit traces + glow blobs. Purely visual. */
export default function BackgroundLayers() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-circuit opacity-40" />
      {/* Ambient glows */}
      <div className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-neon/[0.07] blur-[120px]" />
      <div className="absolute bottom-[-180px] right-[-140px] h-[420px] w-[520px] rounded-full bg-cyan/[0.05] blur-[110px]" />
      <div className="absolute top-[45%] left-[-160px] h-[400px] w-[400px] rounded-full bg-neon/[0.05] blur-[110px]" />
      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(2,10,5,0.8)_100%)]" />
    </div>
  );
}
