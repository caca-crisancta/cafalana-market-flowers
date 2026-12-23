import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Unauthorized } from '../../pages/Unauthorized';
import { PORTAL_ROLES, can, type Permission } from '../../utils/permissions';
import type { Portal } from '../../types/auth';

interface RequireAuthProps {
  portal?: Portal;
  permission?: Permission;
  children: React.ReactElement;
}

/**
 * Route guard untuk tampilan frontend. Semua endpoint privat tetap wajib
 * memeriksa JWT dan role/permission di backend.
 */
export function RequireAuth({ portal, permission, children }: RequireAuthProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mist text-sm text-muted">
        Memeriksa sesi login…
      </div>
    );
  }

  if (!user) return <Navigate to="/staff/login" replace />;
  if (portal && !PORTAL_ROLES[portal].includes(user.role)) return <Unauthorized />;
  if (permission && !can(user.role, permission)) return <Unauthorized inline />;

  return children;
}
