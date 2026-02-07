import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, AlertCircle, BrainCircuit, Settings, Activity, ShieldCheck, RefreshCw } from 'lucide-react';
import { cn, formatTime } from '../lib/utils';

const ENV_MODE = import.meta.env.VITE_MODE || "MOCK";

export const Layout: React.FC = () => {
    const location = useLocation();
    const [lastRefreshed, setLastRefreshed] = React.useState(new Date());

    const handleRefresh = () => {
        setLastRefreshed(new Date());
        // In a real app, this would trigger a re-fetch
        window.location.reload();
    }

    const navItems = [
        { path: '/', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/incidents', label: 'Incidents', icon: AlertCircle },
        { path: '/intelligence', label: 'Learning Intelligence', icon: BrainCircuit },
        { path: '/settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="flex h-screen bg-background text-text overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-card/50 backdrop-blur flex flex-col">
                <div className="p-6 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-primary" />
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-white">
                            UPI-Drishti
                        </h1>
                    </div>
                    <p className="mt-2 text-xs text-muted uppercase tracking-wider font-semibold">
                        Incident Diagnosis
                    </p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                                    : "text-muted hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <div className="bg-blue-900/20 rounded-lg p-3 border border-blue-500/10">
                        <div className="flex items-center gap-2 mb-1">
                            <Activity className="w-4 h-4 text-blue-400" />
                            <span className="text-xs font-semibold text-blue-300">System Status</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-xs text-blue-200">Operational</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-16 border-b border-white/5 bg-background/50 backdrop-blur flex items-center justify-between px-8">
                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            {navItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <span className={cn("w-2 h-2 rounded-full", ENV_MODE === 'MOCK' ? "bg-yellow-500" : "bg-green-500")} />
                            <span className="text-xs font-mono font-medium text-muted">
                                {ENV_MODE === 'MOCK' ? 'MOCK MODE' : 'LIVE API'}
                            </span>
                        </div>

                        <div className="h-6 w-px bg-white/10 mx-2" />

                        <div className="flex items-center gap-4">
                            <span className="text-xs text-muted">
                                Updated: {formatTime(lastRefreshed.toISOString())}
                            </span>
                            <button
                                onClick={handleRefresh}
                                className="p-2 rounded-lg bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors"
                                title="Refresh Data"
                            >
                                <RefreshCw className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-auto p-8 relative">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
