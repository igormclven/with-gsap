import type { ReactElement } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  titleId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleId,
  className = "",
}: SectionHeadingProps): ReactElement {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto items-center text-center" : "items-start"} flex max-w-3xl flex-col ${className}`}
    >
      {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
      <h2
        id={titleId}
        className="font-display text-3xl leading-[1.02] font-bold tracking-[-0.035em] text-balance text-ink sm:text-4xl lg:text-[2.7rem]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
          {description}
        </p>
      )}
    </div>
  );
}
