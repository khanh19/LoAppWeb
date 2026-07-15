import { Apple, Play } from "lucide-react";

interface StoreButtonsProps {
  variant?: "light" | "dark";
}

export function StoreButtons({ variant = "dark" }: StoreButtonsProps) {
  const base =
    "flex items-center gap-3 rounded-2xl px-5 py-3 transition-transform hover:scale-105";
  const styles =
    variant === "light"
      ? "bg-primary-foreground text-primary"
      : "bg-primary text-primary-foreground";

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a href="#get-app" className={`${base} ${styles}`}>
        <Apple className="h-6 w-6" strokeWidth={1.5} />
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-wide opacity-70">
            Download on the
          </span>
          <span className="block text-base font-semibold">App Store</span>
        </span>
      </a>
      <a href="#get-app" className={`${base} ${styles}`}>
        <Play className="h-6 w-6" strokeWidth={1.5} />
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-wide opacity-70">
            Get it on
          </span>
          <span className="block text-base font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
