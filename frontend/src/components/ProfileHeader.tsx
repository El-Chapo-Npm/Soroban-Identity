import React from 'react';
import { ProgressiveAvatar } from './ProgressiveAvatar';

export interface ProfileHeaderProps {
  /** DID controller address, used for the initials fallback and the displayed identifier. */
  did: string;
  /** Full-resolution avatar URL (IPFS gateway), or null when the DID has no avatar. */
  avatarUrl?: string | null;
  /** Stored low-resolution placeholder data URL, shown until the full image loads. */
  avatarPlaceholder?: string | null;
  /** Optional display name from the DID metadata. */
  name?: string | null;
  size?: number;
}

/** Shortens a long identifier to its first and last characters, keeping the full value in the title. */
export function shortenDid(did: string, head = 6, tail = 4): string {
  return did.length > head + tail + 1 ? `${did.slice(0, head)}…${did.slice(-tail)}` : did;
}

/**
 * Profile header: avatar, display name and identifier for a resolved DID.
 * The avatar is the same ProgressiveAvatar used elsewhere, so placeholder, fade and
 * initials fallback behave the same here (issue #1550).
 */
export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ did, avatarUrl, avatarPlaceholder, name, size = 72 }) => (
  <header
    aria-label="Profile"
    style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', minWidth: 0 }}
  >
    <ProgressiveAvatar did={did} src={avatarUrl ?? null} placeholder={avatarPlaceholder ?? null} size={size} />
    <div style={{ minWidth: 0 }}>
      {name && (
        <div style={{ fontSize: '1.1rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {name}
        </div>
      )}
      <code title={did} style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        {shortenDid(did)}
      </code>
    </div>
  </header>
);

export default ProfileHeader;
