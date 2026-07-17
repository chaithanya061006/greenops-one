import { ExecutionContext } from "@nitrostack/core";
export declare class Greenopstools {
    weatherTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        outsideTemperature: any;
        coolingRecommendation: string;
        coolingEfficiencyScore: number;
    }>;
    energyTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        recommendedPowerSource: string;
        costImpactScore: number;
    }>;
    waterTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        recommendation: string;
        waterRiskScore: number;
    }>;
    carbonTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        carbonImpactScore: number;
        recommendation: string;
    }>;
    workloadTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        gpuUsage: any;
        recommendation: string;
        flexibilityScore: number;
    }>;
    batteryTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        batteryCharge: any;
        recommendation: string;
        batteryScore: number;
    }>;
    forecastTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        tomorrowTemperature: any;
        renewableForecast: any;
        electricityForecast: any;
        recommendation: string;
        sustainabilityScore: number;
    }>;
    maintenanceTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        coolingHealth: any;
        batteryHealth: any;
        serverHealth: any;
        infrastructureHealth: string;
        maintenanceRisk: string;
        recommendation: string;
        maintenanceScore: number;
    }>;
    esgTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        carbonReduction: any;
        renewableEnergy: any;
        waterEfficiency: any;
        esgScore: number;
        rating: string;
        compliance: string;
    }>;
    decisionTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        optimizationScore: number;
        finalDecision: string;
        aiConfidence: string;
        estimatedSavings: string;
        carbonReduction: string;
        executiveSummary: string[];
    }>;
    solarTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        recommendation: string;
        solarScore: number;
    }>;
    maintenanceRiskTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        healthScore: any;
        risk: string;
    }>;
    anomalyTool(input: any, ctx: ExecutionContext): Promise<{
        tool: string;
        anomaly: boolean;
        message: string;
    }>;
    decisionEngine(input: any, ctx: ExecutionContext): Promise<{
        optimizationIndex: number;
        recommendation: string;
        estimatedSavings: {
            cost: string;
            water: string;
            carbon: string;
        };
        actions: string[];
        reasoning: string[];
    }>;
    optimizeDatacenter(input: any, ctx: ExecutionContext): Promise<{
        status: string;
        timestamp: string;
        pipeline: ({
            tool: string;
            outsideTemperature: any;
            coolingRecommendation: string;
            coolingEfficiencyScore: number;
        } | {
            tool: string;
            recommendedPowerSource: string;
            costImpactScore: number;
        } | {
            tool: string;
            recommendation: string;
            waterRiskScore: number;
        } | {
            tool: string;
            carbonImpactScore: number;
            recommendation: string;
        } | {
            tool: string;
            gpuUsage: any;
            recommendation: string;
            flexibilityScore: number;
        } | {
            tool: string;
            batteryCharge: any;
            recommendation: string;
            batteryScore: number;
        } | {
            tool: string;
            tomorrowTemperature: any;
            renewableForecast: any;
            electricityForecast: any;
            recommendation: string;
            sustainabilityScore: number;
        } | {
            tool: string;
            coolingHealth: any;
            batteryHealth: any;
            serverHealth: any;
            infrastructureHealth: string;
            maintenanceRisk: string;
            recommendation: string;
            maintenanceScore: number;
        } | {
            tool: string;
            carbonReduction: any;
            renewableEnergy: any;
            waterEfficiency: any;
            esgScore: number;
            rating: string;
            compliance: string;
        } | {
            tool: string;
            optimizationScore: number;
            finalDecision: string;
            aiConfidence: string;
            estimatedSavings: string;
            carbonReduction: string;
            executiveSummary: string[];
        } | {
            tool: string;
            recommendation: string;
            solarScore: number;
        })[];
        finalDecision: {
            tool: string;
            optimizationScore: number;
            finalDecision: string;
            aiConfidence: string;
            estimatedSavings: string;
            carbonReduction: string;
            executiveSummary: string[];
        };
    }>;
}
//# sourceMappingURL=greenops.tools.d.ts.map