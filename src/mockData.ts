import type { Incident } from "./types";

export const MOCK_INCIDENTS: Incident[] = [
    {
        id: 101,
        errorCode: "U19",
        receiverBankCode: "HDFC",
        category: "Timeout",
        severity: "P1",
        status: "OPEN",
        failureCount: 452,
        startTime: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
        lastUpdatedTime: new Date().toISOString(),
    },
    {
        id: 102,
        errorCode: "XC1",
        receiverBankCode: "SBI",
        category: "Network",
        severity: "P0",
        status: "OPEN",
        failureCount: 1250,
        startTime: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
        lastUpdatedTime: new Date().toISOString(),
    },
    {
        id: 103,
        errorCode: "Z99",
        receiverBankCode: "ICICI",
        category: "Application",
        severity: "P2",
        status: "RESOLVED",
        failureCount: 120,
        startTime: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
        lastUpdatedTime: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    },
    {
        id: 104,
        errorCode: "U69",
        receiverBankCode: "AXIS",
        category: "Auth",
        severity: "P3",
        status: "OPEN",
        failureCount: 55,
        startTime: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
        lastUpdatedTime: new Date().toISOString(),
    },
];

export const MOCK_DIAGNOSES = {
    101: {
        id: 501,
        incidentId: 101,
        errorCode: "U19",
        severitySnapshot: "P1",
        status: "PENDING",
        reasoningSummary: "High latency detected in HDFC CBS gateway. Similar pattern observed 3 times this week. Correlated with database maintenance schedule.",
        createdAt: new Date().toISOString(),
        suggestedActions: [
            { id: 1, action: "Reroute traffic to backup gateway", confidence: 0.92 },
            { id: 2, action: "Throttle transactions for 5 mins", confidence: 0.78 },
        ],
    },
    102: {
        id: 502,
        incidentId: 102,
        errorCode: "XC1",
        severitySnapshot: "P0",
        status: "PENDING",
        reasoningSummary: "Massive packet loss detected at switch level. Probable ISP outage in Mumbai region.",
        createdAt: new Date().toISOString(),
        suggestedActions: [
            { id: 3, action: "Escalate to NOC - ISP Link Down", confidence: 0.99 },
        ],
    },
};

export const MOCK_STATS = {
    failureRate: 2.4,
    activeIncidents: 3,
    mttr: 14,
    aiResolutionRate: 68,
    resolutionReuseRate: 82, // Highlight metric
};

export const MOCK_CHART_DATA = {
    failureByBank: [
        { name: "HDFC", value: 450 },
        { name: "SBI", value: 1250 },
        { name: "ICICI", value: 120 },
        { name: "AXIS", value: 55 },
    ],
    incidentsBySeverity: [
        { name: "P0", value: 1, fill: "#DC2626" },
        { name: "P1", value: 1, fill: "#F97316" },
        { name: "P2", value: 1, fill: "#EAB308" },
        { name: "P3", value: 1, fill: "#22C55E" },
    ],
    trend: [
        { time: "10:00", incidents: 2 },
        { time: "10:15", incidents: 5 },
        { time: "10:30", incidents: 3 },
        { time: "10:45", incidents: 8 },
        { time: "11:00", incidents: 4 },
    ]
};

export const MOCK_SOLUTIONS = [
    { id: 1, action: "Restart Gateway Service", successRate: 98, appliedCount: 342, avgResolutionTime: "2m" },
    { id: 2, action: "Clear Cache (Redis)", successRate: 92, appliedCount: 120, avgResolutionTime: "45s" },
    { id: 3, action: "Increase Connection Pool", successRate: 85, appliedCount: 89, avgResolutionTime: "5m" },
    { id: 4, action: "Failover to DR", successRate: 100, appliedCount: 12, avgResolutionTime: "15m" },
];
