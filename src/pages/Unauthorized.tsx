import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlertIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { ROLE_LABEL } from '../utils/permissions';

export function Unauthorized({ inline = false }: {inline?: boolean;}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const home = user?.role === 'admin' ? '/admin' : user?.role === 'manager' ? '/manager' : user?.role === 'owner' ? '/owner' : '/';

  return (
    <div className={`flex w-full items-center justify-center px-5 ${inline ? 'py-20' : 'min-h-screen bg-mist'}`}>
      <div className="max-w-md text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-danger-bg text-danger">
          <ShieldAlertIcon className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold text-charcoal">Akses Tidak Diizinkan</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {user ? `Akun ${user.name} (${ROLE_LABEL[user.role]}) tidak memiliki izin untuk membuka halaman ini.` : 'Silakan masuk dengan akun yang memiliki izin.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link to={home} className="inline-flex h-10 items-center rounded-lg bg-plum px-4 text-sm font-medium text-white hover:bg-plum-dark">
            {user ? 'Kembali ke dashboard saya' : 'Ke beranda'}
          </Link>
          {user && !inline &&
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="h-10 rounded-lg border border-softgray bg-white px-4 text-sm font-medium text-charcoal">
            
              Keluar
            </button>
          }
        </div>
      </div>
    </div>);

}