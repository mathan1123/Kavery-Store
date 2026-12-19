import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { tx } from '../utils/localization';
import type { Role } from '../types/store';

export function RequireAuth({ role, children }: {role: Role;children: React.ReactNode;}) {
  const { user, authLoading, locale } = useStore();
  const location = useLocation();
  if (authLoading) {
    return (
      <div className="container-page py-16 text-center text-sm text-muted">
        {tx(locale, 'Restoring your session…', 'உங்கள் அமர்வு மீட்டமைக்கப்படுகிறது…')}
      </div>
    );
  }
  if (!user || user.role !== role) {
    const target = role === 'admin' ? '/admin/login' : '/login';
    return <Navigate to={`${target}?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  }
  return <>{children}</>;
}