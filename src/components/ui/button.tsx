import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Cada variante é uma classe CSS definida em ./button.css.
 *  - glow:  botão branco com seta + anel de luz a girar só na borda (CTA principal)
 *  - arrow: botão branco com seta
 *  Em ambos, no hover o quadrado preto da seta cresce e enche o botão.
 *  - pill:  pílula preta com bolinha que expande no hover
 */
const buttonVariants = cva("", {
  variants: {
    variant: {
      glow: "btn btn--glow",
      arrow: "btn btn--arrow",
      pill: "btn-pill",
    },
  },
  defaultVariants: {
    variant: "arrow",
  },
});

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Variant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;

function renderInner(variant: Variant, label: React.ReactNode) {
  if (variant === "pill") {
    return (
      <>
        <span className="btn-pill__text">{label}</span>
        <span className="btn-pill__circle" aria-hidden="true" />
      </>
    );
  }

  return (
    <>
      {/* camada preta que cresce a partir da seta no hover */}
      <span className="btn-fill" aria-hidden="true" />
      <span className="btn-label">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
      <span className="btn-ico">
        <ArrowIcon />
      </span>
      {variant === "glow" && <i className="cta-ring" aria-hidden="true" />}
    </>
  );
}

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Passa um único filho (ex.: <Link>) que recebe as classes e o conteúdo. */
    asChild?: boolean;
  };

function Button({
  className,
  variant,
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const v: Variant = variant ?? "arrow";
  const classes = cn(buttonVariants({ variant: v }), className);

  if (asChild && React.isValidElement<{ className?: string; children?: React.ReactNode }>(children)) {
    return React.cloneElement(
      children,
      { ...props, className: cn(classes, children.props.className) } as object,
      renderInner(v, children.props.children),
    );
  }

  return (
    <button data-slot="button" data-variant={v} className={classes} {...props}>
      {renderInner(v, children)}
    </button>
  );
}

export { Button, buttonVariants };
