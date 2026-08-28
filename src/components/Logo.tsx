import { PulseIcon } from "./ui/icons";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const mark = size === "lg" ? "h-11 w-11" : "h-8 w-8";
  const icon = size === "lg" ? "h-5 w-5" : "h-4 w-4";
  const text = size === "lg" ? "text-2xl" : "text-lg";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex ${mark} shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-sm shadow-indigo-600/20`}
      >
        <PulseIcon className={icon} />
      </span>
      <span className={`${text} font-semibold tracking-tight text-gray-900`}>Zealthy</span>
    </span>
  );
}
