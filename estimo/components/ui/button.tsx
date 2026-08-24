import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export default function Button({ variant = "primary", className, ...props }: Props) {
  return (
    <button
      className={cn(
        "px-5 py-2.5 rounded-sm text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
        variant === "primary" && "bg-ink text-paper hover:bg-accent",
        variant === "secondary" &&
          "bg-transparent text-ink border border-line hover:border-ink",
        variant === "ghost" && "bg-transparent text-ink-soft hover:text-ink",
        className
      )}
      {...props}
    />
  );
}
