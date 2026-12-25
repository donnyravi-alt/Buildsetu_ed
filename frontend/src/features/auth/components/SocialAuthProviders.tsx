import { Github } from "lucide-react";
import type { OAuthProviderConfig, OAuthProviderId } from "../../../types/auth";

interface SocialAuthProvidersProps {
  providers: OAuthProviderConfig[];
  disabled?: boolean;
  onSelectProvider: (provider: OAuthProviderId) => void;
}

function GoogleIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
      />
      <path
        fill="#34A853"
        d="M3.5 7.4l3.2 2.4C7.6 7.9 9.6 6.4 12 6.4c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 8.3 2.4 5.1 4.5 3.5 7.4z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.6c2.6 0 4.9-.9 6.5-2.4l-3-2.5c-.8.6-1.9 1-3.5 1-2.6 0-4.9-1.8-5.7-4.2l-3.2 2.5c1.6 3.3 5 5.6 8.9 5.6z"
      />
      <path
        fill="#4285F4"
        d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.2-1 2.2-2 2.9l3 2.5c1.8-1.6 2.7-4.1 2.7-7.7z"
      />
    </svg>
  );
}

function MicrosoftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 21 21" aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
    </svg>
  );
}

function ProviderGlyph({ id }: { id: OAuthProviderId }) {
  if (id === "google") return <GoogleIcon />;
  if (id === "microsoft") return <MicrosoftIcon />;
  return <Github size={17} aria-hidden="true" />;
}

export function SocialAuthProviders({
  providers,
  disabled = false,
  onSelectProvider,
}: SocialAuthProvidersProps) {
  return (
    <div className="asc-oauth-list" role="group" aria-label="Sign in providers">
      {providers.map((provider) => (
        <button
          key={provider.id}
          type="button"
          className="asc-btn asc-btn--oauth"
          disabled={disabled}
          onClick={() => onSelectProvider(provider.id)}
        >
          <ProviderGlyph id={provider.id} />
          <span>{provider.label}</span>
        </button>
      ))}
    </div>
  );
}
