import { NavLink } from 'react-router-dom';
import {
    Package,
    ClipboardList,
    AlertTriangle,
    User
} from 'lucide-react';
import LogoPPM from '../../assets/logo_ppm.png';
import { useAuth } from "../../auth_context/AuthContext";
import LogoutLogic from '../../logic/auth_logic/logout/LogoutLogic';
import { useState } from 'react';
import { User2, LogOut, Menu, X } from 'lucide-react';

export default function NavbarAdmin() {
    const menuItems = [
        { path: '/portal-akses-admin-web-sarpras-afm/barang', label: 'Barang', icon: Package },
        { path: '/portal-akses-admin-web-sarpras-afm/peminjaman', label: 'Peminjaman', icon: ClipboardList },
        { path: '/portal-akses-admin-web-sarpras-afm/laporan-kerusakan', label: 'Lapor Kerusakan', icon: AlertTriangle },
    ];

    const { admin } = useAuth();
    const { handleLogout } = LogoutLogic();

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center gap-3">
                    <div className="flex items-center gap-2.5 shrink-0">
                        <div className="w-8 h-8 flex items-center justify-center shrink-0">
                            <img
                                src={LogoPPM}
                                alt="Logo PPM AFM"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <span className="font-bold text-base sm:text-lg lg:text-xl text-brand-dark whitespace-nowrap">
                            <span className="hidden lg:inline">SARPRAS PPM AFM</span>
                            <span className="hidden sm:inline lg:hidden">SARPRAS</span>
                        </span>
                    </div>

                    <nav
                        aria-label="Main navigation"
                        className="hidden sm:flex items-center gap-1 md:gap-2 lg:gap-4"
                    >
                        {menuItems.map((menu) => {
                            const IconComponent = menu.icon;

                            return (
                                <NavLink
                                    key={menu.path}
                                    to={menu.path}
                                    title={menu.label}
                                    className={({ isActive }) =>
                                        `flex items-center gap-2 px-2.5 lg:px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${isActive
                                            ? 'text-brand-light bg-brand-primary'
                                            : 'text-gray-600 hover:text-brand-primary hover:bg-brand-light'
                                        }`
                                    }
                                >
                                    <IconComponent size={18} className="shrink-0" />
                                    {/* Label tampil mulai ukuran md ke atas */}
                                    <span className="hidden md:inline">{menu.label}</span>
                                </NavLink>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-2 sm:gap-3 lg:gap-5 shrink-0">
                        <div className="hidden sm:flex items-center gap-1.5 text-brand-dark">
                            <User2 size={18} className="shrink-0" />
                            <span className="hidden lg:inline font-bold text-sm max-w-30 truncate">
                                {admin?.username}
                            </span>
                        </div>

                        <button
                            onClick={handleLogout}
                            title="Logout"
                            aria-label="Logout"
                            className="hidden sm:flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-md text-sm font-medium text-brand-dark hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                            <LogOut size={18} className="shrink-0" />
                            <span className="hidden md:inline underline">Logout</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                            aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
                            aria-expanded={isMobileMenuOpen}
                            className="sm:hidden p-2 rounded-md text-gray-600 hover:text-brand-primary hover:bg-brand-light transition-colors"
                        >
                            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {isMobileMenuOpen && (
                <nav
                    aria-label="Mobile navigation"
                    className="sm:hidden border-t border-gray-100 bg-white px-4 pt-2 pb-4 space-y-1 shadow-sm"
                >
                    {menuItems.map((menu) => {
                        const IconComponent = menu.icon;

                        return (
                            <NavLink
                                key={menu.path}
                                to={menu.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
                                        ? 'text-brand-light bg-brand-primary'
                                        : 'text-gray-600 hover:text-brand-primary hover:bg-brand-light'
                                    }`
                                }
                            >
                                <IconComponent size={18} />
                                <span>{menu.label}</span>
                            </NavLink>
                        );
                    })}

                    <div className="pt-3 mt-2 border-t border-gray-100 flex items-center justify-between px-3">
                        <div className="flex items-center gap-2 text-brand-dark text-sm font-bold">
                            <User size={18} />
                            <span className="truncate max-w-40">{admin?.username}</span>
                        </div>

                        <button
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                handleLogout();
                            }}
                            className="flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-700 py-1.5 px-2 rounded-md"
                        >
                            <LogOut size={16} />
                            <span>Logout</span>
                        </button>
                    </div>
                </nav>
            )}
        </header>
    )
}