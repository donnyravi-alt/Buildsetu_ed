import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { AscendaryLogo } from "../../../components/brand/AscendaryLogo";
import {
  ACCOUNT_NAV_ITEMS,
  PRIMARY_NAV_ITEMS,
  type WorkspaceNavItem,
} from "../navigation";

export interface MobileNavigationProps {
  open: boolean;
  onClose: (restoreFocus?: boolean) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function MobileNavGroup({
  heading,
  headingId,
  items,
  pathname,
  onSelectRoute,
}: {
  heading: string;
  headingId: string;
  items: readonly WorkspaceNavItem[];
  pathname: string;
  onSelectRoute: () => void;
}) {
  return (
    <div className="space-y-1.5" role="group" aria-labelledby={headingId}>
      <p
        id={headingId}
        className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-sage/85"
      >
        {heading}
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const active =
            pathname === item.path || pathname.startsWith(`${item.path}/`);
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <Link
                to={item.path}
                onClick={onSelectRoute}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-10 items-center gap-3 rounded-md border px-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass ${
                  active
                    ? "border-brass/35 bg-forest text-ivory"
                    : "border-transparent text-ivory/85 hover:bg-forest/70 hover:text-ivory"
                }`}
              >
                {active && (
                  <span
                    className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-brass"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className={active ? "text-brass" : "text-sage"}
                />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Responsive slide-over drawer for mobile/tablet viewports (< lg).
 * Provides focus trapping, Escape handling, backdrop close, body scroll lock,
 * route-selection close, and focus restoration to the opening menu trigger.
 */
export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const { pathname } = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prevPathnameRef = useRef(pathname);

  // Close drawer automatically whenever route changes while open
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (open) onClose(false);
    }
  }, [pathname, open, onClose]);

  // Body scroll lock, initial focus, Escape handler, and Tab focus trap
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose(true);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (activeElement === first || !drawerRef.current.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeElement === last || !drawerRef.current.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const handleDismiss = () => onClose(true);
  const handleSelectRoute = () => onClose(false);

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        onClick={handleDismiss}
        className="asc-ws-backdrop absolute inset-0 bg-forest-deep/55 opacity-100"
      />

      <div
        ref={drawerRef}
        id="mobile-workspace-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Workspace navigation"
        className="asc-ws-drawer relative flex h-full w-[min(290px,84vw)] translate-x-0 flex-col border-r border-forest bg-forest-deep text-ivory"
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-ivory/12 px-4">
          <Link
            to="/dashboard"
            onClick={handleSelectRoute}
            aria-label="ASCENDARY Dashboard"
            className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
          >
            <AscendaryLogo variant="wordmark" tone="light" size="sm" />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleDismiss}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-ivory/15 text-ivory/85 transition-colors hover:border-ivory/35 hover:bg-forest hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile workspace navigation"
          className="flex flex-1 flex-col justify-between overflow-y-auto px-3 py-5"
        >
          <MobileNavGroup
            heading="Workspace"
            headingId="asc-mobile-primary-heading"
            items={PRIMARY_NAV_ITEMS}
            pathname={pathname}
            onSelectRoute={handleSelectRoute}
          />
          <div className="mt-6 border-t border-ivory/10 pt-4">
            <MobileNavGroup
              heading="Account"
              headingId="asc-mobile-account-heading"
              items={ACCOUNT_NAV_ITEMS}
              pathname={pathname}
              onSelectRoute={handleSelectRoute}
            />
          </div>
        </nav>

        <div className="shrink-0 border-t border-ivory/12 p-3">
          <Link
            to="/"
            onClick={handleSelectRoute}
            className="flex h-9 items-center justify-between rounded-md px-3 text-xs font-medium text-ivory/80 transition-colors hover:bg-forest/70 hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass"
          >
            <span>Back to website</span>
            <ArrowUpRight size={14} aria-hidden="true" className="text-sage" />
          </Link>
        </div>
      </div>
    </div>
  );
}
