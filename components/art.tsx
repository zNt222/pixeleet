import { asset } from "@/lib/site";

type Props = { src: string; alt: string; ratio?: string; eager?: boolean; className?: string };

/** An image in a hairline frame. The file is small already, so it is served as is. */
export function Art({ src, alt, ratio = "16 / 10", eager, className = "" }: Props) {
  return (
    <div className={`overflow-hidden border border-line bg-panel ${className}`} style={{ aspectRatio: ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(src)}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="size-full object-cover"
      />
    </div>
  );
}
