import Link from "next/link";

interface BrandLogoProps {
  /** "header" is the default sticky-header size; "footer" is slightly smaller. */
  size?: "header" | "footer";
  /** Render as a plain block (no link), e.g. inside a footer that already links home. */
  asLink?: boolean;
  className?: string;
}

/**
 * HandwritingMaker brand lockup: the "Hw" script monogram (with pen nib and
 * ink swash) plus the wordmark. Uses the same mark as the favicon so the
 * brand is consistent across tabs, headers and search results.
 */
export default function BrandLogo({ size = "header", asLink = true, className = "" }: BrandLogoProps) {
  const mark = size === "header" ? 40 : 34;
  const content = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/hw-mark-96.webp"
        srcSet="/brand/hw-mark-96.webp 1x, /brand/hw-mark-192.webp 2x"
        width={mark}
        height={mark}
        alt=""
        aria-hidden="true"
        className="shrink-0"
      />
      <span
        className={`font-extrabold tracking-tight leading-none ${size === "header" ? "text-xl" : "text-lg"}`}
      >
        <span className="text-slate-900">Handwriting</span>
        <span className="text-brand">Maker</span>
      </span>
    </>
  );

  const cls = `inline-flex items-center gap-2 ${className}`;
  if (!asLink) return <span className={cls}>{content}</span>;
  return (
    <Link href="/" className={cls} aria-label="HandwritingMaker home">
      {content}
    </Link>
  );
}
