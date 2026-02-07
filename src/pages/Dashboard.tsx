import { useEffect, useState } from 'react';
import { dataSource } from '../services/dataSource';
import type { DashboardStats } from '../types';
import { StatCard } from '../components/ui/StatCard';
import { AlertTriangle, Activity, Brain, CheckCircle, TrendingUp, Clock, User } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from 'recharts';
import { CustomTooltip } from '../components/charts/ChartUtils';

export const Dashboard: React.FC = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [chartData, setChartData] = useState<any>(null);

    useEffect(() => {
        dataSource.getDashboardStats().then(setStats);
        dataSource.getChartData().then(setChartData);
    }, []);

    if (!stats || !chartData) return <div className="p-10 text-center text-muted">Loading Dashboard...</div>;

    return (
        <div className="space-y-6 pb-10">
            {/* High Impact Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Failure Rate (5m)"
                    value={`${stats.failureRate}%`}
                    icon={AlertTriangle}
                    trend={{ value: 0.8, label: 'vs last hour', positive: false }}
                />
                <StatCard
                    title="Active Incidents"
                    value={stats.activeIncidents}
                    icon={Activity}
                    className="border-red-500/20 bg-red-900/10"
                />
                <StatCard
                    title="MTTR"
                    value={`${stats.mttr}m`}
                    icon={Clock}
                    trend={{ value: -12, label: 'improved', positive: true }}
                />
                <StatCard
                    title="Resolution Reuse Rate"
                    value={`${stats.resolutionReuseRate}%`}
                    highlight
                    icon={Brain}
                    subtitle="Intelligence Maturity"
                />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Failures by Bank */}
                <div className="glass-card p-6 rounded-xl col-span-1">
                    <h3 className="text-lg font-semibold text-white mb-4">Failures by Bank</h3>
                    <div className="h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData.failureByBank}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff10' }} />
                                <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Severity Distribution */}
                <div className="glass-card p-6 rounded-xl col-span-1">
                    <h3 className="text-lg font-semibold text-white mb-4">Incidents by Severity</h3>
                    <div className="h-[250px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData.incidentsBySeverity}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {chartData.incidentsBySeverity.map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} stroke="rgba(0,0,0,0)" />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-4 mt-[-20px]">
                        {chartData.incidentsBySeverity.map((entry: any) => (
                            <div key={entry.name} className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.fill }} />
                                <span className="text-xs text-muted">{entry.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Incident Trend */}
                <div className="glass-card p-6 rounded-xl col-span-1">
                    <h3 className="text-lg font-semibold text-white mb-4">Incident Trend (1h)</h3>
                    <div className="h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData.trend}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                <XAxis dataKey="time" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Line
                                    type="monotone"
                                    dataKey="incidents"
                                    stroke="#14B8A6"
                                    strokeWidth={3}
                                    dot={{ fill: '#0B1220', stroke: '#14B8A6', strokeWidth: 2, r: 4 }}
                                    activeDot={{ r: 6, fill: '#14B8A6' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* KPI & AI Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-card p-6 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted">AI Resolution Rate</p>
                        <p className="text-2xl font-bold text-white mt-1">{stats.aiResolutionRate}%</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                        <Brain className="w-5 h-5 text-blue-400" />
                    </div>
                </div>

                <div className="glass-card p-6 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted">Auto-Triaged</p>
                        <p className="text-2xl font-bold text-white mt-1">92%</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                </div>

                <div className="glass-card p-6 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted">Escalation Accuracy</p>
                        <p className="text-2xl font-bold text-white mt-1">99.4%</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-purple-400" />
                    </div>
                </div>

                <div className="glass-card p-6 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted">Dev Intervention</p>
                        <p className="text-2xl font-bold text-white mt-1">8%</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
                        <User className="w-5 h-5 text-orange-400" />
                    </div>
                </div>
            </div>
        </div>
    );
};
