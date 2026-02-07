import type { Incident, DashboardStats, AiDiagnosis } from "../types";
import { MOCK_INCIDENTS, MOCK_STATS, MOCK_DIAGNOSES, MOCK_SOLUTIONS, MOCK_CHART_DATA } from "../mockData";
import { api } from "../lib/api";

// Environment toggle - defaults to API if not specified
const ENV_MODE = import.meta.env.VITE_MODE || "API";

export const dataSource = {
    getDashboardStats: async (): Promise<DashboardStats> => {
        if (ENV_MODE === "MOCK") {
            return Promise.resolve(MOCK_STATS);
        }
        try {
            return await api.get<DashboardStats>("/dashboard/stats");
        } catch (error) {
            console.error("Failed to fetch dashboard stats, falling back to mock", error);
            return Promise.resolve(MOCK_STATS);
        }
    },

    getIncidents: async (): Promise<Incident[]> => {
        if (ENV_MODE === "MOCK") {
            return Promise.resolve(MOCK_INCIDENTS);
        }
        try {
            return await api.get<Incident[]>("/incidents");
        } catch (error) {
            console.error("Failed to fetch incidents, falling back to mock", error);
            return Promise.resolve(MOCK_INCIDENTS);
        }
    },

    getIncidentById: async (id: number): Promise<Incident | undefined> => {
        // Mock implementation as requested for now
        if (ENV_MODE === "MOCK" || true) {
            const incident = MOCK_INCIDENTS.find(i => i.id === id);
            return Promise.resolve(incident);
        }
        return Promise.resolve(undefined);
    },

    getDiagnosis: async (incidentId: number): Promise<AiDiagnosis | null> => {
        // Mock implementation as requested for now
        if (ENV_MODE === "MOCK" || true) {
            // @ts-ignore
            const diagnosis = MOCK_DIAGNOSES[incidentId];
            return Promise.resolve(diagnosis || null);
        }
        return Promise.resolve(null);
    },

    getSolutionStats: async () => {
        // Mock implementation as requested for now
        if (ENV_MODE === "MOCK" || true) {
            return Promise.resolve(MOCK_SOLUTIONS);
        }
        return Promise.resolve([]);
    },

    getChartData: async () => {
        if (ENV_MODE === "MOCK") {
            return Promise.resolve(MOCK_CHART_DATA);
        }
        try {
            return await api.get<any>("/dashboard/charts");
        } catch (error) {
            console.error("Failed to fetch chart data, falling back to mock", error);
            return Promise.resolve(MOCK_CHART_DATA);
        }
    }
};
