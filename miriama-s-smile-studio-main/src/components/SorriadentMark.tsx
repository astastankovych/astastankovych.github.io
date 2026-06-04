import iconUrl from "@/assets/sorriadent-icon.svg";
import wordmarkUrl from "@/assets/sorriadentlogo.svg";

export function SorriadentMark({ variant = "horizontal", className = "" }: { variant?: "horizontal" | "icon"; className?: string }) {
  if (variant === "icon") {
    return <img src={iconUrl} alt="SORRIADENT" className={className} />;
  }
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img src={iconUrl} alt="" aria-hidden className="h-8 w-8" />
      <span className="font-serif text-[1.35rem] tracking-[0.22em] font-medium text-foreground">SORRIADENT</span>
    </div>
  );
}
