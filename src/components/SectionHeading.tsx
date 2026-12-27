import Reveal from "./Reveal";

interface SectionHeadingProps {
  label: string; // small kicker, e.g. "FEATURED PROJECTS"
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export default function SectionHeading({ label, title, subtitle, icon }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 md:mb-12 text-center md:text-left">
      <div className="mb-3 flex items-center justify-center gap-3 md:justify-start">
        {icon && <span className="text-neon">{icon}</span>}
        <span className="section-label">{'//'} {label}</span>
      </div>
      <h2 className="font-head text-3xl font-bold text-white md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 max-w-2xl text-sm text-emerald-100/60 md:text-base md:ml-0 mx-auto">{subtitle}</p>}
      <div className="mx-auto mt-4 h-px w-40 bg-gradient-to-r from-transparent via-neon/60 to-transparent md:mx-0 md:w-64" />
    </Reveal>
  );
}
