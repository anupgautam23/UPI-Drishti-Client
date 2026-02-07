import { useEffect, useState } from 'react';
import { dataSource } from '../services/dataSource';
import type { Incident } from '../types';
import { SeverityBadge } from '../components/ui/SeverityBadge';
import { formatTime, formatDate } from '../lib/utils';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const IncidentsList: React.FC = () => {
    const [incidents, setIncidents] = useState<Incident[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        dataSource.getIncidents().then(setIncidents);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white">Active Incidents</h2>
                    <p className="text-muted text-sm mt-1">Manage and diagnose real-time payment failures</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search error code..."
                            className="bg-card border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50 w-64"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>
            </div>

            <div className="glass-card rounded-xl overflow-hidden border border-white/5">
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-muted uppercase text-xs font-semibold tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Incident ID</th>
                            <th className="px-6 py-4">Details</th>
                            <th className="px-6 py-4">Severity</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Failures</th>
                            <th className="px-6 py-4">Started</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {incidents.map((incident) => (
                            <tr
                                key={incident.id}
                                className="hover:bg-white/5 transition-colors cursor-pointer group"
                                onClick={() => navigate(`/incidents/${incident.id}`)}
                            >
                                <td className="px-6 py-4 font-mono text-primary group-hover:underline">#{incident.id}</td>
                                <td className="px-6 py-4">
                                    <div className="font-medium text-white">{incident.errorCode} - {incident.receiverBankCode}</div>
                                    <div className="text-xs text-muted">{incident.category}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <SeverityBadge severity={incident.severity} />
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${incident.status === 'OPEN' ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'
                                        }`}>
                                        {incident.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-mono text-white">{incident.failureCount.toLocaleString()}</td>
                                <td className="px-6 py-4 text-muted">
                                    {formatTime(incident.startTime)}
                                    <div className="text-xs opacity-50">{formatDate(incident.startTime)}</div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <ArrowRight className="w-4 h-4 text-muted opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {incidents.length === 0 && (
                    <div className="p-8 text-center text-muted">No incidents found.</div>
                )}
            </div>
        </div>
    );
};
