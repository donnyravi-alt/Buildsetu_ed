import { useCallback, useRef, useState, type ReactNode } from "react";
import {
  PageContainer,
  type PageContainerWidth,
} from "../../../components/ui/workspace";
import type { WorkspaceNavItem } from "../navigation";
import "../workspace.css";
import { MobileNavigation } from "./MobileNavigation";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export interface AppShellProps {
  currentRoute: WorkspaceNavItem;
  containerWidth?: PageContainerWidth;
  children: ReactNode;
}

/**
 * Framed authenticated application shell for Milestones 3–8.
 * Seats the forest-green Sidebar and ivory workspace container inside a subtle
 * outer frame so both panels read as deliberate, bounded architectural surfaces.
 */
export function AppShell({
  currentRoute,
  containerWidth = "default",
  children,
}: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleCloseMobileNav = useCallback((restoreFocus = true) => {
    setMobileNavOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    } else {
      requestAnimationFrame(() => {
        document.getElementById("main-content")?.focus();
      });
    }
  }, []);

  const handleOpenMobileNav = useCallback(() => {
    setMobileNavOpen(true);
  }, []);

  return (
    <div className="asc-ws-frame min-h-screen text-graphite lg:flex lg:gap-3 lg:p-3">
      <a
        href="#main-content"
        className="asc-ws-skip-link rounded-md border border-brass bg-forest-deep px-4 py-2 text-xs font-medium text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
      >
        Skip to main content
      </a>

      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      {mobileNavOpen && (
        <MobileNavigation
          open={mobileNavOpen}
          onClose={handleCloseMobileNav}
        />
      )}

      {/* Distinct contained main workspace panel */}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col bg-ivory lg:min-h-[calc(100vh-1.5rem)] lg:rounded-lg lg:border lg:border-border">
        <Topbar
          ref={menuButtonRef}
          currentRoute={currentRoute}
          mobileNavOpen={mobileNavOpen}
          onOpenMobileNav={handleOpenMobileNav}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 focus:outline-none"
        >
          <PageContainer width={containerWidth}>{children}</PageContainer>
        </main>
      </div>
    </div>
  );
}
