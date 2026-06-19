type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  inverse?: boolean;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  inverse = false,
}: SectionTitleProps) {
  return (
    <div className="mb-10">
      <p
        className={`text-sm font-black tracking-[0.22em] ${
          inverse ? "text-white/70" : "text-nikkeiBlue"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-4xl font-black tracking-wide md:text-6xl ${
          inverse ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-3xl text-base font-bold leading-8 ${
            inverse ? "text-white/78" : "text-ink/70"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
