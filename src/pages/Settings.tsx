import React, { useState } from 'react';
import { Save } from 'lucide-react';

export const Settings: React.FC = () => {
    const [envMode, setEnvMode] = useState(import.meta.env.VITE_MODE || 'MOCK');

    return (
        <div className="max-w-2xl space-y-6">
            <h2 className="text-2xl font-bold text-white">System Settings</h2>

            <div className="glass-card p-6 rounded-xl space-y-6">
                <h3 className="text-lg font-semibold text-white border-b border-white/5 pb-4">Configuration</h3>

                <div className="space-y-4">
                    <label className="block">
                        <span className="text-sm font-medium text-muted">Environment Mode</span>
                        <div className="mt-2 grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setEnvMode('MOCK')}
                                className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${envMode === 'MOCK'
                                        ? 'bg-primary/20 border-primary text-primary'
                                        : 'bg-white/5 border-white/10 text-muted hover:bg-white/10'
                                    }`}
                            >
                                MOCK (Simulation)
                            </button>
                            <button
                                onClick={() => setEnvMode('API')}
                                className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${envMode === 'API'
                                        ? 'bg-green-500/20 border-green-500 text-green-500'
                                        : 'bg-white/5 border-white/10 text-muted hover:bg-white/10'
                                    }`}
                            >
                                LIVE API
                            </button>
                        </div>
                        <p className="mt-2 text-xs text-muted">
                            Switching modes requires a hard refresh to take effect in .env config contexts.
                        </p>
                    </label>

                    <label className="block">
                        <span className="text-sm font-medium text-muted">API Endpoint</span>
                        <input
                            type="text"
                            disabled
                            value="https://api.upi-drishti.internal/v1"
                            className="mt-2 w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-muted cursor-not-allowed"
                        />
                    </label>
                </div>

                <div className="pt-4 flex justify-end">
                    <button className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg transition-colors">
                        <Save className="w-4 h-4" />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};
