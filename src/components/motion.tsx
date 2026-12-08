"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, useSyncExternalStore, type ReactElement, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { cn } from "@/lib/utils";

/*
 * Motion toolkit. Scroll reveals are CSS transitions toggled by an
 * IntersectionObserver (see "Motion system" in globals.css), so content stays
 * visible without JavaScript and costs nothing on the main thread.
 * Scroll-linked effects (parallax, progress line) use CSS scroll-driven
 * animations — no JavaScript; browsers without support simply show them static.
 */

function useShowOnView<T extends HTMLElement>(margin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = "";
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return ref;
}

type RevealVariant = "up" | "fade" | "scale" | "wipe" | "left";

/** Fade/slide an element in on first entry into the viewport. */
export function Reveal({
  children,
  delay = 0,
  variant = "up",
  className,
}: {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}) {
  const ref = useShowOnView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-reveal={variant}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Reveals each direct child in sequence. Children keep their own element
 * (no wrapper), so grid and list layouts are unaffected.
 */
export function Stagger({
  children,
  as: Tag = "div",
  variant = "up",
  className,
  ...rest
}: {
  children: ReactNode;
  as?: "div" | "ul" | "ol";
  variant?: RevealVariant;
  className?: string;
  [data: `data-${string}`]: string | undefined;
}) {
  const ref = useShowOnView<HTMLElement>();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new MutationObserver(() => {
      if ("shown" in el.dataset) {
        el.querySelectorAll<HTMLElement>(":scope > [data-reveal]").forEach((c) => (c.dataset.shown = ""));
        observer.disconnect();
      }
    });
    observer.observe(el, { attributes: true, attributeFilter: ["data-shown"] });
    return () => observer.disconnect();
  }, [ref]);

  let i = 0;
  const items = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    const el = child as ReactElement<{ style?: React.CSSProperties; "data-reveal"?: string }>;
    return cloneElement(el, {
      "data-reveal": variant,
      style: { ...el.props.style, "--i": i++ } as React.CSSProperties,
    });
  });
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className} {...rest}>
      {items}
    </Tag>
  );
}

/**
 * Word-by-word masked reveal for headings. Accepts strings, <br/>, and
 * inline elements (e.g. an italic accent span) whose text is split too.
 */
export function SplitText({
  children,
  as: Tag = "h2",
  className,
  delay = 0,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "blockquote";
  className?: string;
  delay?: number;
}) {
  const ref = useShowOnView<HTMLElement>("0px 0px -5% 0px");
  let w = 0;

  const words = (text: string, cls?: string, keyBase = "") =>
    text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((part, j) =>
        /^\s+$/.test(part) ? (
          " "
        ) : (
          <span key={`${keyBase}${j}`} className="mask">
            <span className={cn("word", cls)} style={{ "--w": w++ } as React.CSSProperties}>
              {part}
            </span>
          </span>
        ),
      );

  const render = (node: ReactNode, key = ""): ReactNode =>
    Children.map(node, (child, idx) => {
      if (typeof child === "string" || typeof child === "number") return words(String(child), undefined, `${key}${idx}-`);
      if (isValidElement(child)) {
        const el = child as ReactElement<{ className?: string; children?: ReactNode; "data-split-keep"?: string }>;
        if (el.type === "br") return child;
        // Elements marked data-split-keep (e.g. an underlined accent word) animate as one unit
        if (el.props["data-split-keep"] !== undefined || (el.type as { splitKeep?: boolean }).splitKeep) {
          return (
            <span key={`${key}${idx}-keep`} className="mask">
              <span className="word" style={{ "--w": w++ } as React.CSSProperties}>
                {child}
              </span>
            </span>
          );
        }
        if (typeof el.props.children === "string") return words(el.props.children, el.props.className, `${key}${idx}-`);
        return render(el.props.children, `${key}${idx}-`);
      }
      return child;
    });

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-split=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {render(children)}
    </Tag>
  );
}

/** Vertical parallax for imagery (CSS scroll-driven). Children fill the frame. */
export function Parallax({
  children,
  offset = 60,
  className,
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        data-parallax=""
        className="absolute inset-x-0"
        style={{ top: -offset, bottom: -offset, "--parallax": `${offset}px` } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

/** A line that draws itself as the following sibling scrolls into view (CSS scroll-driven). */
export function ScrollLine({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("h-px bg-line", className)}>
      <div data-scroll-line="" className="h-full origin-left bg-gold" />
    </div>
  );
}

/** Endless horizontal ticker. Content is duplicated for a seamless loop. */
export function Marquee({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("group/marquee relative flex overflow-hidden", className)}>
      <div className="flex w-max shrink-0 animate-marquee items-center group-hover/marquee:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Smooth, eased wheel scrolling. Disabled for reduced-motion users. */
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: { offset: -96 },
        prevent: (node) => !!node.closest("[data-lenis-prevent], [data-radix-popper-content-wrapper], [role=dialog]"),
      }}
    >
      {children}
    </ReactLenis>
  );
}
