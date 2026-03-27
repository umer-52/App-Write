import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function Section({
  children,
  className,
  id,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative w-full py-[96px] lg:py-[112px]", className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
