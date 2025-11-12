import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
};

export function SectionHeading({
  title,
  subtitle,
  className,
  titleClassName,
  subtitleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("text-center max-w-2xl mx-auto", className)}>
      <h2 className={cn("text-4xl md:text-5xl font-bold uppercase text-transparent bg-clip-text bg-gradient-to-br from-gold-200 to-gold", titleClassName)}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-4 text-lg text-muted-foreground", subtitleClassName)}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
