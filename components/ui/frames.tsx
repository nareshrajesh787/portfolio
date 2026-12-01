import Image from "next/image";

/** Landscape screenshot with a thin border. */
export function BrowserFrame({ src, alt, sizes, className = "" }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-[16/10] rounded-xl overflow-hidden border border-line-strong bg-band ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}

/**
 * A light research figure (e.g. a matplotlib plot) shown as a paper plate, so it reads as an
 * intentional figure on the dark site rather than a pasted screenshot.
 */
export function FigurePlate({ src, alt, sizes, className = "" }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-[16/10] rounded-xl overflow-hidden bg-[#fafaf7] p-3 ${className}`}>
      <div className="relative h-full w-full">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-contain" />
      </div>
    </div>
  );
}

/** Portrait screenshot inside a phone bezel. */
export function PhoneFrame({ src, alt, sizes, className = "" }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-[9/19] rounded-[1.75rem] border-[7px] border-[#050506] ring-1 ring-line-strong overflow-hidden bg-[#050506] ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}
