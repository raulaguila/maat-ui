import type { ReactNode } from "react";

/** The sign-in, sign-up and recovery screens: one card with the form and, on
 * desktop, the product's brand column. The product supplies its wordmark (by
 * height: 36 on the mobile strip, 44 above the form), its theme and language
 * controls and the brand column's texts. Wrap it in AuthLayout. */
export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  wordmark,
  controls,
  panel,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  footer?: ReactNode;
  wordmark: (height: number) => ReactNode;
  controls?: ReactNode;
  panel?: { mark?: ReactNode; tagline: string; body: string };
}) {
  return (
    <div data-ui-auth-card className="relative bg-card dark:bg-background">
      <div aria-hidden data-ui-auth-brand-strip>{wordmark(36)}</div>
      <div data-ui-auth-form className="relative flex flex-col justify-center">
        {controls && <div className="mb-4 flex items-center justify-end gap-1 text-foreground lg:hidden">{controls}</div>}
        <div className="mx-auto w-full max-w-sm space-y-8">
          <div className="hidden w-full justify-center lg:flex">{wordmark(44)}</div>
          <div>
            <h1 className="font-heading text-xl font-semibold tracking-tight">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>}
            {/* Auth fields and buttons are 44px tall on every device. */}
            <div className="mt-6 space-y-5 [&_[data-slot=button]]:h-11 [&_[data-slot=button]]:rounded-md [&_[data-slot=input]]:h-11 [&_[data-slot=input]]:rounded-md [&_[data-slot=input]]:px-3 [&_[data-slot=input]]:text-base [&_[data-slot=input]]:shadow-none [&_[data-slot=input]]:focus-visible:ring-1 [&_[data-slot=input]]:focus-visible:ring-ring/40 md:[&_[data-slot=input]]:text-sm">
              {children}
            </div>
          </div>
          {footer && <div className="text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </div>
      {panel && (
        <div className="relative hidden flex-col overflow-hidden bg-(--brand-panel) text-(--brand-foreground) lg:flex">
          {controls && (
            <div className="relative z-20 flex items-center justify-end gap-1 p-6 text-(--brand-foreground) [&_button]:text-(--brand-foreground) [&_button:hover]:bg-white/10">
              {controls}
            </div>
          )}
          {panel.mark && (
            // Upper half only: behind the headline it fought the text.
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 bottom-1/2 flex items-center justify-center overflow-hidden opacity-[0.14]">
              {panel.mark}
            </div>
          )}
          <div className="relative z-10 mt-auto max-w-md space-y-3 p-10 pr-12 pb-12">
            <h2 className="font-heading text-3xl leading-tight font-semibold text-(--brand-foreground)">{panel.tagline}</h2>
            <p className="text-sm leading-relaxed text-pretty text-(--brand-foreground)">{panel.body}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/** Centers an AuthCard on the screen. */
export function AuthLayout({ children }: { children: ReactNode }) {
  return <main data-ui-auth-layout>{children}</main>;
}
