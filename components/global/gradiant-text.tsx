import { cn } from "@/lib/utils";

export const GradientText = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3] bg-clip-text text-transparent",
      className
    )}
  >
    {children}
  </span>
);
