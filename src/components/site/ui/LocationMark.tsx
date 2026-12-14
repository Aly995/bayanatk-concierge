import { Icon } from "./Icon";

/**
 * A simple location logo: a map pin in a circle. Decorative (the address and the Google Maps
 * link beside it carry the information).
 * - `light`: on white or ivory sections, a green circle with a brass ring around it.
 * - `dark`: on the green footer, a faint circle with a brass pin.
 */
export function LocationMark({ tone = "light", size = "lg", className = "" }: { tone?: "light" | "dark"; size?: "lg" | "sm"; className?: string }) {
  const sizes = size === "lg" ? "size-24 md:size-44" : "size-10";
  const icon = size === "lg" ? "size-10 md:size-16" : "size-5";
  const colours =
    tone === "light"
      ? "bg-hotel text-hotel-on-primary ring-1 ring-hotel-accent ring-offset-[6px] ring-offset-hotel-paper md:ring-offset-[10px]"
      : "bg-hotel-on-primary/10 text-hotel-accent";
  return (
    <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full ${sizes} ${colours} ${className}`}>
      <Icon name="pin" className={icon} />
    </span>
  );
}
