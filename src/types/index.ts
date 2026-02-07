export type Severity = "P0" | "P1" | "P2" | "P3";

export type IncidentStatus = "OPEN" | "RESOLVED";

export interface Incident {
    id: number;
    errorCode: string;
    receiverBankCode: string;
    category: string;
    severity: Severity;
    status: IncidentStatus;
    failureCount: number;
    startTime: string; // ISO date string
    lastUpdatedTime: string;
}

export interface AiSuggestedAction {
    id: number;
    action: string;
    confidence: number;
}

export interface AiDiagnosis {
    id: number;
    incidentId: number;
    errorCode: string;
    severitySnapshot: Severity;
    status: "PENDING" | "SUPERSEDED" | "COMPLETED" | "DISCARDED";
    reasoningSummary: string;
    createdAt: string;
    suggestedActions: AiSuggestedAction[];
}

export interface DashboardStats {
    failureRate: number; // percentage
    activeIncidents: number;
    mttr: number; // minutes
    aiResolutionRate: number; // percentage
    resolutionReuseRate: number; // percentage
}

export interface ChartDataPoint {
    name: string;
    value: number;
    color?: string;
}
