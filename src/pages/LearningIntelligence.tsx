import { useEffect, useState } from 'react';
import { dataSource } from '../services/dataSource';
import { StatCard } from '../components/ui/StatCard';
import { BrainCircuit, Zap, CheckCircle, Database } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { CustomTooltip } from '../components/charts/ChartUtils';

export const LearningIntelligence: React.FC = () => {
    const [solutions, setSolutions] = useState<any[]>([]);

    useEffect(() => {
        dataSource.getSolutionStats().then(setSolutions);
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/10 rounded-xl">
                    <BrainCircuit className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Learning Intelligence</h2>
                    <p className="text-muted">Autonomous pattern recognition and solution repository</p>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Active Patterns"
                    value="1,248"
                    icon={Database}
                    trend={{ value: 12, label: 'new this week', positive: true }}
                />
                <StatCard
                    title="Action Success Rate"
                    value="94.2%"
                    icon={CheckCircle}
                    className="border-green-500/20 bg-green-900/10"
                />
                <StatCard
                    title="Avg. Diagnosis Time"
                    value="420ms"
                    icon={Zap}
                    trend={{ value: -5, label: 'latency', positive: true }}
                />
            </div>

            {/* Top Solutions Table */}
            <div className="glass-card rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Top Performing Solutions</h3>
                </div>
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-muted uppercase text-xs font-semibold tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Solution Action</th>
                            <th className="px-6 py-4">Success Rate</th>
                            <th className="px-6 py-4">Applied Count</th>
                            <th className="px-6 py-4">Avg Resolution Time</th>
                            <th className="px-6 py-4">Efficiency Score</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {solutions.map((sol) => (
                            <tr key={sol.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-medium text-white">{sol.action}</td>
                                <td className="px-6 py-4">
                                    <span className="text-green-400 font-bold">{sol.successRate}%</span>
                                </td>
                                <td className="px-6 py-4 text-white">{sol.appliedCount}</td>
                                <td className="px-6 py-4 text-muted">{sol.avgResolutionTime}</td>
                                <td className="px-6 py-4">
                                    <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-blue-500 to-teal-400"
                                            style={{ width: `${sol.successRate}%` }}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Histogram Placeholder */}
            <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-6">Success Rate Distribution</h3>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={solutions}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis dataKey="action" stroke="#9CA3AF" tick={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff10' }} />
                            <Bar dataKey="successRate" fill="#8B5CF6" radius={[4, 4, 0, 0]} barSize={60} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="mt-4 flex justify-center gap-8 text-xs text-muted">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-purple-500"></div>
                            <span>Success Probability {'>'} 90%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
