import { ReactNode } from "react";

export default function Background({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/bg-rio.webp"
          alt="Paisagem panoramica do Rio de Janeiro"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f3d7a]/40 via-[#164a8a]/30 to-[#0a2a52]/60" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
