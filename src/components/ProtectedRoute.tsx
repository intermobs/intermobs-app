import { useEffect, useState } from 'react';
import { getCurrentUser } from '../lib/supabase';
import type { JSX } from 'react';

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const [user, setUser] = useState<any>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    getCurrentUser()
      .then((currentUser) => setUser(currentUser))
      .catch(() => setUser(null))
      .finally(() => setChecked(true));
  }, []);

  if (!checked) return null;
  if (!user) {
    window.location.replace('https://efa-matches-safety-security.netlify.app/login');
    return null;
  }
  return children;
}