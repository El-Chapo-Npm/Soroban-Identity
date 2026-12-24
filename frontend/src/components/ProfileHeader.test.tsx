import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProfileHeader, shortenDid } from './ProfileHeader';

const DID = 'GABCDEFGHIJKLMNOPQRSTUVWXYZ234567ABCDEFGHIJKLMNOPQRSTUVW';
const PLACEHOLDER = 'data:image/jpeg;base64,AAAA';

describe('shortenDid', () => {
  it('keeps the first 6 and last 4 characters of a long identifier', () => {
    expect(shortenDid(DID)).toBe(`${DID.slice(0, 6)}…${DID.slice(-4)}`);
  });

  it('returns short identifiers unchanged', () => {
    expect(shortenDid('GABC')).toBe('GABC');
  });
});

describe('ProfileHeader', () => {
  it('shows the display name and the shortened identifier, with the full DID in the title', () => {
    render(<ProfileHeader did={DID} name="Ada" />);
    expect(screen.getByText('Ada')).toBeTruthy();
    expect(screen.getByTitle(DID).textContent).toBe(shortenDid(DID));
  });

  it('omits the name line when no name is set', () => {
    render(<ProfileHeader did={DID} name={null} />);
    expect(screen.queryByText('Ada')).toBeNull();
  });

  it('renders the stored placeholder while the full avatar is still loading', () => {
    const { container } = render(
      <ProfileHeader did={DID} avatarUrl="https://gateway.example/ipfs/CID" avatarPlaceholder={PLACEHOLDER} />,
    );
    const placeholder = container.querySelector(`img[src="${PLACEHOLDER}"]`);
    expect(placeholder).not.toBeNull();
    expect(placeholder?.getAttribute('aria-hidden')).toBe('true');
  });

  it('falls back to a labelled initials avatar when the DID has no avatar', () => {
    render(<ProfileHeader did={DID} avatarUrl={null} />);
    const avatar = screen.getByRole('img', { name: `Avatar for ${DID}` });
    expect(avatar.textContent).toMatch(/[A-Z0-9]/);
  });
});
