import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image 
        src="https://dubaigolddistrict.com/themes/custom/dgd_theme/images/resources/logo.svg" 
        alt="Dubai Gold District Logo"
        width={28}
        height={28}
        className="text-gold"
      />
      <span className="font-semibold text-xl tracking-tight text-foreground whitespace-nowrap">
        Dubai Gold District
      </span>
    </div>
  );
}
