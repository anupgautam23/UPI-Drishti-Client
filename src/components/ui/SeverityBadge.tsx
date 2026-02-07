import React from 'react';
import { cn } from '../../lib/utils';
import type { Severity } from '../../types';

interface SeverityBadgeProps {
    severity: Severity;
    className?: string;
}

const severityConfig: Record<Severity, string> = {
    P0: "bg-severity-p0/10 text-severity-p0 border-severity-p0/20",
    P1: "bg-severity-p1/10 text-severity-p1 border-severity-p1/20",
    P2: "bg-severity-p2/10 text-severity-p2 border-severity-p2/20",
    P3: "bg-severity-p3/10 text-severity-p3 border-severity-p3/20",
};

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity, className }) => {
    return (
        <span className={cn(
            "px-2.5 py-0.5 rounded-full text-xs font-semibold border",
            severityConfig[severity],
            className
        )}>
            {severity}
        </span>
    );
};
