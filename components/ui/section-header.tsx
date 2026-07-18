interface SectionHeaderProps {
  title: string;
  eyebrow?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  title,
  eyebrow,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow ? (
        <p className="mb-4 font-geist text-label-sm uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-geist text-headline-lg-mobile text-on-surface md:text-headline-lg">
        {title}
      </h2>
      {align === "center" ? (
        <div className="mx-auto mt-4 h-1 w-12 bg-primary" aria-hidden="true" />
      ) : null}
      {description ? (
        <p className="mt-4 font-inter text-body-lg text-on-surface-variant">{description}</p>
      ) : null}
    </div>
  );
}
