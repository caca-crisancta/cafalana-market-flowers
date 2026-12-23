import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, EyeIcon, EyeOffIcon, AlertCircleIcon } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Field } from '../ui/Field';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { siteImages } from '../../data/siteImages';
import { inputClass } from '../../utils/styles';
import type { Role } from '../../types/auth';

interface LoginCardProps {
  heading: string;
  text: string;
  submitLabel: string;
}

const DASHBOARD_BY_ROLE: Record<Role, string> = {
  admin: '/admin',
  manager: '/manager',
  owner: '/owner'
};

export function LoginCard({ heading, text, submitLabel }: LoginCardProps) {
  const { login, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  useEffect(() => {
    if (!authLoading && user) navigate(DASHBOARD_BY_ROLE[user.role], { replace: true });
  }, [user, authLoading, navigate]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!identifier.trim()) next.identifier = 'Username wajib diisi.';
    if (!password) next.password = 'Password wajib diisi.';
    setErrors(next);
    setAuthError('');
    if (Object.keys(next).length) return;

    setLoading(true);
    const result = await login(identifier.trim(), password);
    setLoading(false);

    if (!result.ok) {
      setAuthError(result.error);
      return;
    }

    navigate(DASHBOARD_BY_ROLE[result.user.role], { replace: true });
  };

  return (
    <div className="grid min-h-screen w-full bg-mist lg:grid-cols-[1fr_1.1fr]">
      <div className="relative hidden overflow-hidden lg:block">
        <img src={siteImages.login} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute left-10 top-10"><Logo /></div>
        <p className="absolute bottom-10 left-10 max-w-xs font-deco text-xl text-plum">
          Setiap Bunga Punya Cerita, Setiap Momen Punya Makna.
        </p>
      </div>

      <div className="flex flex-col px-5 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <span className="lg:hidden"><Logo size="sm" /></span>
          <Link to="/" className="ml-auto inline-flex items-center gap-1.5 text-sm text-muted hover:text-plum">
            <ArrowLeftIcon className="h-4 w-4" /> Kembali ke situs
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum">Area Staf Cafalana</p>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-tight text-charcoal">{heading}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>

          <form onSubmit={submit} noValidate className="mt-8 space-y-4">
            {authError && (
              <p className="flex items-start gap-2 rounded-lg bg-danger-bg px-3 py-2.5 text-sm text-danger" role="alert">
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" /> {authError}
              </p>
            )}
            <Field label="Username" htmlFor="staff-username" required error={errors.identifier}>
              <input
                id="staff-username"
                className={inputClass}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username"
                aria-invalid={!!errors.identifier}
              />
            </Field>
            <Field label="Password" htmlFor="staff-password" required error={errors.password}>
              <div className="relative">
                <input
                  id="staff-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`${inputClass} pr-11`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((show) => !show)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md p-2 text-muted hover:text-plum"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                </button>
              </div>
            </Field>
            <div className="flex justify-end">
              <button type="button" onClick={() => setForgotOpen(true)} className="text-sm font-medium text-plum hover:underline">
                Lupa Password?
              </button>
            </div>
            <Button type="submit" size="lg" loading={loading} className="w-full">
              {loading ? 'Memverifikasi…' : submitLabel}
            </Button>
          </form>
          <p className="mt-6 text-center text-xs leading-relaxed text-muted">
            Akses ini khusus untuk staf Cafalana yang memiliki akun.
          </p>
        </div>
      </div>

      <Modal
        open={forgotOpen}
        onClose={() => {
          setForgotOpen(false);
          setForgotSent(false);
        }}
        title="Lupa Password"
        size="sm"
      >
        {forgotSent ? (
          <p className="text-sm leading-relaxed text-muted">
            Pengaturan ulang password belum tersedia otomatis. Silakan hubungi Owner Cafalana untuk mengatur ulang akses akun.
          </p>
        ) : (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted">
              Untuk menjaga keamanan akun, pengaturan ulang password dilakukan oleh Owner Cafalana.
            </p>
            <Button type="button" className="w-full" onClick={() => setForgotSent(true)}>
              Mengerti
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
