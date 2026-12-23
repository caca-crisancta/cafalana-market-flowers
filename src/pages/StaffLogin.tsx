import { LoginCard } from '../components/auth/LoginCard';

export function StaffLogin() {
  return (
    <LoginCard
      heading="Masuk ke Area Staf"
      text="Gunakan satu akun staf Cafalana. Sistem akan mengarahkanmu ke dashboard sesuai peran dan hak akses akun."
      submitLabel="Masuk"
    />
  );
}
