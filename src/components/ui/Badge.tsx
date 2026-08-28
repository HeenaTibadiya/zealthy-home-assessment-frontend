import type { ReactNode } from "react";

const COLORS: Record<string, string> = {
  gray: "bg-gray-100 text-gray-700",
  indigo: "bg-indigo-100 text-indigo-700",
  green: "bg-green-100 text-green-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
};

export function Badge({ children, color = "gray" }: { children: ReactNode; color?: keyof typeof COLORS }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${COLORS[color]}`}>
      {children}
    </span>
  );
}
