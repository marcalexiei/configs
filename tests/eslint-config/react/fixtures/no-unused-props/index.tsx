import type { JSX } from 'react';

interface UserProfileProps {
  username: string;
  avatarUrl: string;
}
export function UserProfile({ username }: UserProfileProps): JSX.Element {
  return <div>{username}</div>;
}
