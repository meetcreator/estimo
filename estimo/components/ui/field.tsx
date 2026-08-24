import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      {hint && <span className="block text-xs text-ink-soft mt-0.5">{hint}</span>}
      <div className="mt-1.5">{children}</div>
      {error && <span className="block text-xs text-brick mt-1">{error}</span>}
    </label>
  );
}

const baseControl =
  "w-full bg-surface border border-line rounded-sm px-3 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-slate focus:outline-none transition-colors";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(baseControl, props.className)} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(baseControl, "resize-none", props.className)} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cn(baseControl, "bg-surface", props.className)} />;
}

export function Checkbox({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer select-none">
      <input
        type="checkbox"
        {...props}
        className="h-4 w-4 accent-accent border-line rounded-none"
      />
      {label}
    </label>
  );
}
