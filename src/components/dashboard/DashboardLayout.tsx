import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useAuth } from '../../contexts/AuthContext';
import { adminNav, managerNav, ownerNav } from '../../data/dashboardNav';

export function DashboardLayout({
  area
}: {
  area: 'admin' | 'manager' | 'owner';
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
 const items =
  area === 'admin'
    ? adminNav
    : area === 'manager'
      ? managerNav
      : ownerNav;
const areaLabel =
  area === 'admin'
    ? 'Dashboard Admin'
    : area === 'manager'
      ? 'Dashboard Manager'
      : 'Dashboard Owner';

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/staff/login', { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-mist">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-softgray lg:block no-print">
        <Sidebar items={items} areaLabel={areaLabel} onLogout={handleLogout} />
      </aside>

      <AnimatePresence>
        {mobileOpen &&
        <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div className="absolute inset-0 bg-charcoal/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setMobileOpen(false)} aria-hidden="true" />
            <motion.aside
            className="absolute inset-y-0 left-0 w-72 shadow-xl"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigasi dashboard">
            
              <Sidebar items={items} areaLabel={areaLabel} onNavigate={() => setMobileOpen(false)} onLogout={handleLogout} />
            </motion.aside>
          </div>
        }
      </AnimatePresence>

      <div className="lg:pl-64">
  <Topbar
    area={area}
    title={areaLabel}
    onMenu={() => setMobileOpen(true)}
  />

  {(user?.role === 'manager' || user?.role === 'owner') && (
  <div className="flex flex-wrap gap-3 border-b border-softgray bg-white px-4 py-3 sm:px-6">

    {/* Dashboard Admin */}
    <button
      type="button"
      onClick={() => navigate('/admin')}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        area === 'admin'
          ? 'bg-plum text-white'
          : 'bg-mist text-charcoal hover:bg-blush'
      }`}
    >
      Dashboard Admin
    </button>

    {/* Dashboard Manager */}
    <button
      type="button"
      onClick={() => navigate('/manager')}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        area === 'manager'
          ? 'bg-plum text-white'
          : 'bg-mist text-charcoal hover:bg-blush'
      }`}
    >
      Dashboard Manager
    </button>

    {/* Dashboard Owner - Khusus Owner */}
    {user?.role === 'owner' && (
      <button
        type="button"
        onClick={() => navigate('/owner')}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
          area === 'owner'
            ? 'bg-plum text-white'
            : 'bg-mist text-charcoal hover:bg-blush'
        }`}
      >
        Dashboard Owner
      </button>
    )}

    </div>
)}

        <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}