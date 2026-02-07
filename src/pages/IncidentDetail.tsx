import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dataSource } from '../services/dataSource';
import type { Incident, AiDiagnosis } from '../types';
import { SeverityBadge } from '../components/ui/SeverityBadge';
import { ArrowLeft, BrainCircuit, CheckCircle, XCircle, Clock, ShieldAlert, GitBranch, Zap } from 'lucide-react';
import { formatTime, cn } from '../lib/utils';

export const IncidentDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [incident, setIncident] = useState<Incident | undefined>(undefined);
    const [diagnosis, setDiagnosis] = useState<AiDiagnosis | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            dataSource.getIncidentById(Number(id)).then(setIncident);
            dataSource.getDiagnosis(Number(id)).then(setDiagnosis);
            setLoading(false);
        }
    }, [id]);

    if (loading) return <div className="p-10 text-center">Loading...</div>;
    if (!incident) return <div className="p-10 text-center">Incident not found</div>;

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={() => navigate('/incidents')}
                    className="p-2 rounded-lg hover:bg-white/5 text-muted transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                        Incident #{incident.id}
                        <SeverityBadge severity={incident.severity} />
                    </h1>
                    <p className="text-muted text-sm mt-1">
                        Started at {formatTime(incident.startTime)} • {incident.receiverBankCode} Payment Gateway
                    </p>
                </div>
                <div className="ml-auto flex gap-3">
                    <button className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium text-sm transition-colors shadow-lg shadow-green-900/20">
                        Resolve Incident
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Context */}
                <div className="space-y-6">
                    <div className="glass-card p-6 rounded-xl border border-white/5 space-y-4">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <ShieldAlert className="w-5 h-5 text-red-400" />
                            Impact Analysis
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 rounded-lg bg-white/5">
                                <p className="text-xs text-muted mb-1">Error Code</p>
                                <p className="font-mono text-lg text-white font-medium">{incident.errorCode}</p>
                            </div>
                            <div className="p-3 rounded-lg bg-white/5">
                                <p className="text-xs text-muted mb-1">Failures</p>
                                <p className="font-mono text-lg text-red-400 font-bold">{incident.failureCount}</p>
                            </div>
                            <div className="p-3 rounded-lg bg-white/5 col-span-2">
                                <p className="text-xs text-muted mb-1">Impact Category</p>
                                <p className="text-sm text-white">{incident.category} Infrastructure</p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-xl border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-blue-400" />
                            Timeline
                        </h3>
                        <div className="space-y-4 relative pl-4 border-l border-white/10 ml-2">
                            <div className="relative">
                                <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-red-500 border-2 border-background"></div>
                                <p className="text-sm text-white">Incident Detected</p>
                                <p className="text-xs text-muted">{formatTime(incident.startTime)}</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-blue-500 border-2 border-background"></div>
                                <p className="text-sm text-white">AI Diagnosis Running</p>
                                <p className="text-xs text-muted">{formatTime(new Date(new Date(incident.startTime).getTime() + 1000 * 30).toISOString())}</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-teal-500 border-2 border-background animate-pulse"></div>
                                <p className="text-sm text-white">Diagnosis Ready</p>
                                <p className="text-xs text-muted">Just now</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: AI Workspace (Wide) */}
                <div className="lg:col-span-2 space-y-6">
                    {diagnosis ? (
                        <div className="glass-card rounded-xl border border-primary/20 bg-primary/5 overflow-hidden">
                            <div className="p-6 border-b border-primary/10 bg-primary/10">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                        <BrainCircuit className="w-6 h-6 text-primary" />
                                        AI Diagnosis
                                    </h3>
                                    <div className="px-3 py-1 bg-primary/20 rounded-full border border-primary/20 text-xs text-primary font-medium tracking-wide uppercase">
                                        Confidence: High
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 space-y-6">
                                <div className="space-y-2">
                                    <h4 className="text-sm font-medium text-muted uppercase tracking-wider">Root Cause Analysis</h4>
                                    <p className="text-lg text-white leading-relaxed">
                                        {diagnosis.reasoningSummary}
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-sm font-medium text-muted uppercase tracking-wider flex items-center gap-2">
                                        <Zap className="w-4 h-4" />
                                        Suggested Remediation
                                    </h4>

                                    <div className="space-y-3">
                                        {diagnosis.suggestedActions.map((action) => (
                                            <div key={action.id} className="group p-4 rounded-xl border border-white/10 bg-card hover:border-primary/50 transition-all duration-200">
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <span className="text-base font-semibold text-white">{action.action}</span>
                                                            <span className={cn(
                                                                "px-2 py-0.5 rounded text-[10px] font-bold",
                                                                action.confidence > 0.9 ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                                                            )}>
                                                                {Math.round(action.confidence * 100)}% Match
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-muted">
                                                            Based on 14 similar resolved incidents in the past month.
                                                        </p>
                                                    </div>
                                                    <div className="flex gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                                                        <button className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-transparent hover:border-red-500/30 transition-all" title="Reject">
                                                            <XCircle className="w-5 h-5" />
                                                        </button>
                                                        <button className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-medium shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all">
                                                            <CheckCircle className="w-4 h-4" />
                                                            Apply Fix
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <button className="w-full py-3 rounded-lg border border-dashed border-white/20 text-muted hover:border-white/40 hover:text-white transition-all flex items-center justify-center gap-2 text-sm font-medium">
                                        <GitBranch className="w-4 h-4" />
                                        Propose Alternative Action
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="glass-card p-10 rounded-xl flex flex-col items-center justify-center text-center">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 animate-pulse">
                                <BrainCircuit className="w-8 h-8 text-muted" />
                            </div>
                            <h3 className="text-lg font-medium text-white">Analyzing Failure Patterns...</h3>
                            <p className="text-muted mt-2">AI is diagnosing cross-correlations with network logs.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
