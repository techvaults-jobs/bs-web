import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

/*
 * The client's BS monogram logo, redrawn as vector artwork (Bodoni Moda
 * outlines) from the supplied original. Files live in /public/brand;
 * the original is kept in docs/brand/client-original-logo.jpg.
 */

/** Header lockup: monogram + one-line wordmark. */
export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={clsx("inline-flex shrink-0 items-center", className)}>
      <Image
        src={dark ? "/brand/bsg-logo-horizontal-reverse.svg" : "/brand/bsg-logo-horizontal.svg"}
        alt="The Big Sek Group"
        width={279}
        height={48}
        unoptimized
        preload
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}

/** The full stacked logo, as supplied by the client. */
export function LogoStacked({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Image
      src={dark ? "/brand/bsg-logo-reverse.svg" : "/brand/bsg-logo.svg"}
      alt="The Big Sek Group"
      width={480}
      height={357}
      unoptimized
      className={clsx("h-auto", className)}
    />
  );
}
