import { ReactNode } from "react";
import Image from "next/image";

export default function Background({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/bg-rio.webp"
          alt="Paisagem panoramica do Rio de Janeiro"
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f3d7a]/40 via-[#164a8a]/30 to-[#0a2a52]/60" />
      </div>
      <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
    </div>
  );
}
