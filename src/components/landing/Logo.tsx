import logo from "@/assets/lo-logo.png";

interface LogoProps {
  className?: string;
  /** Invert to a light logo for dark backgrounds. */
  light?: boolean;
}

// Lô! brand wordmark image.
export function Logo({ className, light }: LogoProps) {
  return (
    <img
      src={logo}
      alt="Lô!"
      className={`h-8 w-auto object-contain ${light ? "brightness-0 invert" : ""} ${className ?? ""}`}
    />
  );
}
