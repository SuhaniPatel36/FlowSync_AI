import React from "react";
import { cn } from "../../utils/cn";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  badge?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  description,
  align = "center",
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16 space-y-4",
        align === "center" ? "text-center mx-auto max-w-3xl" : "text-left",
        className
      )}
      {...props}
    >
      {badge && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC801]/20 bg-[#FFC801]/10 px-3.5 py-1 text-xs font-bold tracking-wide text-[#FFC801] uppercase font-[JetBrains_Mono]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFC801] animate-pulse" />
          {badge}
        </span>
      )}
      
      <h2 className="text-3xl font-extrabold tracking-tight text-[#F1F6F4] sm:text-4xl lg:text-5xl bg-gradient-to-r from-[#F1F6F4] via-[#F1F6F4] to-[#89a5ad] bg-clip-text text-transparent font-[JetBrains_Mono]">
        {title}
      </h2>
      
      {description && (
        <p className="text-lg text-[#89a5ad] leading-relaxed font-normal">
          {description}
        </p>
      )}
    </div>
  );
};
