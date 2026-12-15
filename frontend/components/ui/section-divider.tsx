export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-3.5 w-full border-y border-white/10"
      style={{
        backgroundImage:
          "repeating-linear-gradient(-45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 8px)",
      }}
    />
  );
}
