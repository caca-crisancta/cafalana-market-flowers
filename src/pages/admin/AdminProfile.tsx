import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckIcon, LogOutIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { PERMISSION_LABEL, ROLE_LABEL, permissionsFor } from '../../utils/permissions';

export function AdminProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <div>
      <PageHeader title="Profil" subtitle="Informasi akun dan hak akses kamu." demo={false} />
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Panel>
          <div className="flex flex-col items-center p-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-blush font-serif text-3xl text-plum">{user.name.charAt(0)}</span>
            <p className="mt-4 text-lg font-semibold text-charcoal">{user.name}</p>
            <p className="text-sm text-muted">{user.email}</p>
            <span className="mt-3 rounded-full bg-mist px-3 py-1 text-xs font-medium text-plum">{ROLE_LABEL[user.role]}</span>
            <Button
              variant="outline"
              className="mt-6 w-full"
              icon={<LogOutIcon className="h-4 w-4" />}
              onClick={() => {
                logout();
                navigate('/staff/login', { replace: true });
              }}>
              
              Logout
            </Button>
          </div>
        </Panel>
        <div className="space-y-6">
          <Panel title="Hak akses">
            <ul className="grid gap-2 p-5 sm:grid-cols-2">
              {permissionsFor(user.role).map((p) =>
              <li key={p} className="flex items-center gap-2 text-sm text-charcoal">
                  <CheckIcon className="h-4 w-4 text-ok" aria-hidden="true" /> {PERMISSION_LABEL[p]}
                </li>
              )}
            </ul>
          </Panel>
          <Panel title="Keamanan akun">
            <p className="p-5 text-sm leading-relaxed text-muted">
              Sesi login menggunakan token dari backend dan memiliki masa berlaku terbatas. Token disimpan pada session browser, lalu diverifikasi kembali ke server saat aplikasi dibuka.
            </p>
          </Panel>
        </div>
      </div>
    </div>);

}