import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="label-mono mb-4">{eyebrow}</p>
      )}
      <h2 id={id} className="heading-lg text-[#f0f4f8] mb-4">{title}</h2>
      {subtitle && (
        <p className="body-lg text-[#8b95a1] leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
