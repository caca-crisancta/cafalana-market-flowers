import { NavLink } from 'react-router-dom';
import { LogOutIcon } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { useAuth } from '../../contexts/AuthContext';
import { can, ROLE_LABEL } from '../../utils/permissions';
import type { DashNavItem } from '../../data/dashboardNav';

interface SidebarProps {
  items: DashNavItem[];
  areaLabel: string;
  onNavigate?: () => void;
  onLogout: () => void;
}

export function Sidebar({ items, areaLabel, onNavigate, onLogout }: SidebarProps) {
  const { user } = useAuth();
  const visible = items.filter((i) => can(user?.role, i.permission));
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="border-b border-softgray px-5 py-5">
        <Logo size="sm" />
        <p className="mt-2 text-xs font-medium text-muted">{areaLabel}</p>
      </div>
      <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 py-4" aria-label={areaLabel}>
        <ul className="space-y-0.5">
          {visible.map((item) =>
          <li key={item.to}>
              <NavLink
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-150 ${
              isActive ? 'bg-plum font-medium text-white' : 'text-charcoal/80 hover:bg-mist hover:text-plum'}`

              }>
              
                <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
      <div className="border-t border-softgray p-3">
        {user &&
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blush text-sm font-semibold text-plum">{user.name.charAt(0)}</span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-charcoal">{user.name}</p>
              <p className="text-xs text-muted">{ROLE_LABEL[user.role]}</p>
            </div>
          </div>
        }
        <button
          type="button"
          onClick={onLogout}
          className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-charcoal/80 transition-colors duration-150 hover:bg-danger-bg hover:text-danger">
          
          <LogOutIcon className="h-4 w-4" aria-hidden="true" /> Logout
        </button>
      </div>
    </div>);

}