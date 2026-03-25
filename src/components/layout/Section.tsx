import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: keyof JSX.IntrinsicElements;
}

export default function Section({
  children,
  className,
  id,
  as: Tag = "section",
  ...props
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28",
        className
      )}
      {...props}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </Tag>
  );
}
