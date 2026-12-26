import { ChevronRight, LogOut, Menu, User } from "lucide-react";
import { forwardRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeToggle } from "../../../components/ui/workspace";
import { useOptionalAuth } from "../../auth/context/useAuth";
import type { WorkspaceNavItem } from "../navigation";

export interface TopbarProps {
  currentRoute: WorkspaceNavItem;
  mobileNavOpen: boolean;
  onOpenMobileNav: () => void;
}

function getUserInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Flush docked workspace topbar inside the contained workspace panel.
 * Matches Sidebar header height (h-14) for horizontal datum alignment.
 * Hosts the global Light / Dark / System ThemeToggle (replaces stale Foundation Preview label).
 */
export const Topbar = forwardRef<HTMLButtonElement, TopbarProps>(
  function Topbar({ currentRoute, mobileNavOpen, onOpenMobileNav }, menuButtonRef) {
    const auth = useOptionalAuth();
    const navigate = useNavigate();
    const [signingOut, setSigningOut] = useState(false);

    const initials = auth?.user ? getUserInitials(auth.user.fullName) : "";

    const handleSignOut = async () => {
      if (!auth || signingOut) return;
      setSigningOut(true);
      try {
        await auth.signOut();
        navigate("/login", { replace: true });
      } finally {
        setSigningOut(false);
      }
    };

    return (
      <header className="sticky top-0 z-30 shrink-0 border-b border-line bg-canvas/95 backdrop-blur-sm lg:static lg:rounded-t-[10px]">
        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={onOpenMobileNav}
              aria-label="Open navigation menu"
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-workspace-nav"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-panel text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring lg:hidden"
            >
              <Menu size={17} aria-hidden="true" />
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-1.5 text-sm"
            >
              {currentRoute.path === "/dashboard" ? (
                <span
                  aria-current="page"
                  className="truncate font-display text-sm font-semibold text-ink-primary"
                >
                  Dashboard
                </span>
              ) : (
                <>
                  <Link
                    to="/dashboard"
                    className="hidden shrink-0 text-ink-muted transition-colors hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:inline"
                  >
                    Dashboard
                  </Link>
                  <ChevronRight
                    size={14}
                    aria-hidden="true"
                    className="hidden shrink-0 text-ink-muted/70 sm:inline"
                  />
                  <span
                    aria-current="page"
                    className="truncate font-display text-sm font-semibold text-ink-primary"
                  >
                    {currentRoute.label}
                  </span>
                </>
              )}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeToggle variant="compact" />

            <span
              className="hidden h-4 w-px bg-line sm:inline-block"
              aria-hidden="true"
            />

            <Link
              to="/profile"
              aria-label={auth?.user ? `Profile: ${auth.user.fullName}` : "Profile"}
              className="inline-flex h-8 items-center gap-2 rounded-md border border-line bg-panel px-2 text-xs font-medium text-ink-body transition-colors hover:border-line-strong hover:bg-subtle hover:text-ink-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:pr-2.5"
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full bg-action-bg font-mono text-[11px] font-medium text-action-fg"
                aria-hidden="true"
              >
                {initials || <User size={12} />}
              </span>
              <span className="hidden max-w-[140px] truncate sm:inline">
                {auth?.user?.fullName ?? "Profile"}
              </span>
            </Link>

            {auth && (
              <button
                type="button"
                onClick={() => void handleSignOut()}
                disabled={signingOut}
                aria-label={signingOut ? "Signing out" : "Sign Out"}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-panel px-2 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-60 sm:px-2.5"
              >
                <LogOut size={13} aria-hidden="true" />
                <span className="hidden sm:inline">
                  {signingOut ? "Signing out…" : "Sign Out"}
                </span>
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }
);
