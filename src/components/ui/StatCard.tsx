import React from 'react';
import { cn } from '../../lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon?: LucideIcon;
    trend?: {
        value: number;
        label: string;
        positive?: boolean;
    };
    highlight?: boolean; // For "Resolution Reuse Rate"
    className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
    title,
    value,
    subtitle,
    icon: Icon,
    trend,
    highlight,
    className
}) => {
    return (
        <div className={cn(
            "p-6 rounded-xl border transition-all duration-200",
            highlight
                ? "bg-primary/10 border-primary/50 shadow-[0_0_15px_rgba(37,99,235,0.2)]"
                : "glass-card border-white/5 hover:border-white/10 hover:translate-y-[-2px]",
            className
        )}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className={cn("text-sm font-medium", highlight ? "text-primary-foreground" : "text-muted")}>
                        {title}
                    </h3>
                </div>
                {Icon && (
                    <div className={cn("p-2 rounded-lg", highlight ? "bg-primary/20" : "bg-white/5")}>
                        <Icon className={cn("w-5 h-5", highlight ? "text-primary" : "text-gray-400")} />
                    </div>
                )}
            </div>

            <div className="flex items-end gap-2">
                <div className={cn("text-3xl font-bold tracking-tight", highlight ? "text-primary" : "text-white")}>
                    {value}
                </div>
                {trend && (
                    <span className={cn("text-xs mb-1 font-medium", trend.positive ? "text-green-500" : "text-red-500")}>
                        {trend.value > 0 ? '+' : ''}{trend.value}% {trend.label}
                    </span>
                )}
            </div>

            {subtitle && (
                <p className="mt-2 text-xs text-muted-foreground opacity-70">
                    {subtitle}
                </p>
            )}
        </div>
    );
};
