import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center", className)}>
      <Image 
        src="https://dubaigolddistrict.com/themes/custom/dgd_theme/images/resources/logo.svg" 
        alt="Dubai Gold District Logo"
        width={180}
        height={45}
        className="text-gold"
      />
    </div>
  );
}
