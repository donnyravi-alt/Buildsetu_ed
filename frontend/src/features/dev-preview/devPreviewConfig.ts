/**
 * Double-gated check for the temporary visual-inspection preview mode.
 * Requires BOTH Vite development mode (import.meta.env.DEV === true)
 * AND explicit opt-in (VITE_DEV_PREVIEW === "true").
 *
 * Production builds statically fold import.meta.env.DEV to false,
 * making preview mode impossible to activate in production bundles.
 */
export function isDevPreviewEnabled(): boolean {
  return (
    import.meta.env.DEV === true &&
    import.meta.env.VITE_DEV_PREVIEW === "true"
  );
}
