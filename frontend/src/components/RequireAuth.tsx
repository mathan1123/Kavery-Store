import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import type { Role } from '../types/store';

export function RequireAuth({ role, children }: {role: Role;children: React.ReactNode;}) {
  const { user, authLoading } = useStore();
  const location = useLocation();
  if (authLoading) {
    return <div className="container-page py-16 text-center text-sm text-muted">Restoring your session…</div>;
  }
  if (!user || user.role !== role) {
    const target = role === 'admin' ? '/admin/login' : '/login';
    return <Navigate to={`${target}?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  }
  return <>{children}</>;
}