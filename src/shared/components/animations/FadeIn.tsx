import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
};

export function FadeIn({ children }: FadeInProps) {
  return <div className="animate-in fade-in duration-500">{children}</div>;
}
