import Image from "next/image";
import { UserRound } from "lucide-react";

export function PortraitPlaceholder({
  className = "",
  src,
  alt = "Portrait of Olasupo Aishat",
}: {
  className?: string;
  src?: string;
  alt?: string;
}) {
  if (src) {
    return (
      <div className={`portrait-placeholder portrait-placeholder--image ${className}`} role="img" aria-label={alt}>
        <Image src={src} alt={alt} fill sizes="(max-width: 820px) 82vw, 32vw" />
      </div>
    );
  }

  return (
    <div className={`portrait-placeholder ${className}`} role="img" aria-label="Portrait placeholder for Olasupo Aishat">
      <div className="portrait-placeholder__halo" />
      <div className="portrait-placeholder__figure">
        <UserRound aria-hidden="true" />
      </div>
      <span>Portrait</span>
    </div>
  );
}
