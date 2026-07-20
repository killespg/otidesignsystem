import * as React from "react";
import Image from "next/image";

const MARK_RATIO = 512 / 512;
const WORDMARK_RATIO = 821 / 232;

/** Icon-only OtimizIA mark — real brand asset, dark-background variant. */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/otimizia-mark-dark.png"
      alt="OtimizIA"
      width={size}
      height={Math.round(size / MARK_RATIO)}
      className={className}
      priority
    />
  );
}

/** Full OtimizIA wordmark (mark + "OtimizIA" text) — real brand asset, dark-background variant. */
export function LogoWordmark({ height = 24, className }: { height?: number; className?: string }) {
  return (
    <Image
      src="/otimizia-logo-dark.png"
      alt="OtimizIA"
      width={Math.round(height * WORDMARK_RATIO)}
      height={height}
      className={className}
      priority
    />
  );
}

/**
 * Full wordmark that swaps light/dark asset via Tailwind's `dark:` class —
 * for surfaces that can render in either theme (e.g. FloatingNav), unlike
 * the always-dark app screens where the plain dark-only LogoWordmark fits.
 */
export function LogoWordmarkAdaptive({ height = 24, className }: { height?: number; className?: string }) {
  const width = Math.round(height * WORDMARK_RATIO);
  return (
    <>
      <Image
        src="/otimizia-logo.png"
        alt="OtimizIA"
        width={width}
        height={height}
        className={`${className ?? ""} dark:hidden`}
        priority
      />
      <Image
        src="/otimizia-logo-dark.png"
        alt="OtimizIA"
        width={width}
        height={height}
        className={`${className ?? ""} hidden dark:block`}
        priority
      />
    </>
  );
}
