import { ArrowUpRight, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { AscendaryLogo } from "../../../components/brand/AscendaryLogo";
import {
  ACCOUNT_NAV_ITEMS,
  PRIMARY_NAV_ITEMS,
  type WorkspaceNavItem,
} from "../navigation";

export interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

function isRouteActive(currentPath: string, itemPath: string): boolean {
  return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
}

interface SidebarNavListProps {
  items: readonly WorkspaceNavItem[];
  heading: string;
  headingId: string;
  pathname: string;
  collapsed: boolean;
}

function SidebarNavList({
  items,
  heading,
  headingId,
  pathname,
  collapsed,
}: SidebarNavListProps) {
  return (
    <div className="space-y-1.5" role="group" aria-labelledby={headingId}>
      <p
        id={headingId}
        className={
          collapsed
            ? "sr-only"
            : "px-3 pb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-nav-muted"
        }
      >
        {heading}
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const active = isRouteActive(pathname, item.path);
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <Link
                to={item.path}
                aria-current={active ? "page" : undefined}
                aria-label={collapsed ? item.label : undefined}
                title={collapsed ? item.label : undefined}
                className={`group relative flex h-10 items-center rounded-md border text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring ${
                  collapsed ? "justify-center px-2" : "gap-3 px-3"
                } ${
                  active
                    ? "border-nav-accent/35 bg-sidebar-active text-nav-text"
                    : "border-transparent text-nav-text/80 hover:bg-sidebar-active/65 hover:text-nav-text"
                }`}
              >
                {active && (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-nav-accent"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`shrink-0 ${
                    active
                      ? "text-nav-accent"
                      : "text-nav-muted group-hover:text-nav-text"
                  }`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Contained desktop forest-green navigation panel seated inside the workspace frame.
 * Header height (h-14) aligns precisely with Topbar inside the main workspace container.
 */
export function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const { pathname } = useLocation();

  return (
    <aside
      aria-label="Workspace sidebar"
      className={`asc-ws-sidebar hidden shrink-0 flex-col border border-line/20 bg-sidebar text-nav-text lg:sticky lg:top-3 lg:flex lg:h-[calc(100vh-1.5rem)] lg:rounded-[10px] ${
        collapsed ? "w-[68px]" : "w-[248px]"
      }`}
    >
      <div
        className={`flex h-14 shrink-0 items-center border-b border-nav-border/12 ${
          collapsed ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        {!collapsed && (
          <Link
            to="/dashboard"
            className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
            aria-label="ASCENDARY Dashboard"
          >
            <AscendaryLogo variant="wordmark" tone="light" size="sm" />
          </Link>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-nav-border/15 text-nav-text/80 transition-colors hover:border-nav-border/35 hover:bg-sidebar-active hover:text-nav-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {collapsed ? (
            <PanelLeftOpen size={15} aria-hidden="true" />
          ) : (
            <PanelLeftClose size={15} aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        aria-label="Primary workspace navigation"
        className="flex flex-1 flex-col justify-between overflow-y-auto px-3 py-5"
      >
        <SidebarNavList
          items={PRIMARY_NAV_ITEMS}
          heading="Workspace"
          headingId="asc-sidebar-primary-heading"
          pathname={pathname}
          collapsed={collapsed}
        />

        <div className="mt-6 border-t border-nav-border/10 pt-4">
          <SidebarNavList
            items={ACCOUNT_NAV_ITEMS}
            heading="Account"
            headingId="asc-sidebar-account-heading"
            pathname={pathname}
            collapsed={collapsed}
          />
        </div>
      </nav>

      <div className="shrink-0 border-t border-nav-border/12 p-3">
        <Link
          to="/"
          aria-label={collapsed ? "ASCENDARY Home" : undefined}
          title={collapsed ? "ASCENDARY Home" : undefined}
          className={`flex h-9 items-center rounded-md text-xs font-medium text-nav-text/80 transition-colors hover:bg-sidebar-active/70 hover:text-nav-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring ${
            collapsed ? "justify-center px-2" : "justify-between px-3"
          }`}
        >
          {!collapsed && <span>Back to website</span>}
          <ArrowUpRight size={14} aria-hidden="true" className="text-nav-muted" />
        </Link>
      </div>
    </aside>
  );
}
