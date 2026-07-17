var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ToolDecorator as Tool, Widget, z } from "@nitrostack/core";
export class Greenopstools {
    // -------------------------------------------------------
    // WEATHER TOOL
    // -------------------------------------------------------
    async weatherTool(input, ctx) {
        ctx.logger.info("Weather Tool Running");
        let viability = "";
        let score = 0;
        if (input.outside_temp_celsius < 30) {
            viability = "Free Air Cooling Recommended";
            score = 95;
        }
        else if (input.outside_temp_celsius <= 38) {
            viability = "Partial Free Air Cooling";
            score = 65;
        }
        else {
            viability = "Mechanical Cooling Required";
            score = 20;
        }
        return {
            tool: "Weather Intelligence",
            outsideTemperature: input.outside_temp_celsius,
            coolingRecommendation: viability,
            coolingEfficiencyScore: score
        };
    }
    // -------------------------------------------------------
    // ENERGY TOOL
    // -------------------------------------------------------
    async energyTool(input, ctx) {
        ctx.logger.info("Energy Tool Running");
        let source = "Grid";
        let score = 50;
        if (input.solar_generation === "high") {
            source = "Solar";
            score = 95;
        }
        else if (input.electricity_price === "high") {
            source = "Battery";
            score = 85;
        }
        else {
            source = "Grid";
            score = 60;
        }
        return {
            tool: "Energy Intelligence",
            recommendedPowerSource: source,
            costImpactScore: score
        };
    }
    // -------------------------------------------------------
    // WATER TOOL
    // -------------------------------------------------------
    async waterTool(input, ctx) {
        ctx.logger.info("Water Tool Running");
        let recommendation = "";
        let risk = 0;
        switch (input.water_availability) {
            case "low":
                recommendation =
                    "Reduce Liquid Cooling";
                risk = 90;
                break;
            case "medium":
                recommendation =
                    "Balanced Cooling";
                risk = 55;
                break;
            default:
                recommendation =
                    "Normal Water Cooling";
                risk = 20;
        }
        return {
            tool: "Water Intelligence",
            recommendation,
            waterRiskScore: risk
        };
    }
    // -------------------------------------------------------
    // CARBON TOOL
    // -------------------------------------------------------
    async carbonTool(input, ctx) {
        ctx.logger.info("Carbon Tool Running");
        let score = 0;
        let action = "";
        switch (input.grid_carbon_intensity) {
            case "low":
                score = 20;
                action = "Grid Power Acceptable";
                break;
            case "medium":
                score = 60;
                action = "Prefer Solar";
                break;
            case "high":
                score = 95;
                action = "Use Battery/Solar";
                break;
        }
        return {
            tool: "Carbon Intelligence",
            carbonImpactScore: score,
            recommendation: action
        };
    }
    // -------------------------------------------------------
    // GPU WORKLOAD TOOL
    // -------------------------------------------------------
    async workloadTool(input, ctx) {
        ctx.logger.info("Workload Tool Running");
        let recommendation = "";
        let flexibilityScore = 0;
        if (input.gpu_usage_percent > 90) {
            recommendation = "Critical Workload - Keep Running";
            flexibilityScore = 10;
        }
        else if (input.gpu_usage_percent > 70) {
            recommendation = "Partially Flexible";
            flexibilityScore = 50;
        }
        else {
            recommendation = "Shift to Off-Peak Hours";
            flexibilityScore = 95;
        }
        return {
            tool: "GPU Workload Intelligence",
            gpuUsage: input.gpu_usage_percent,
            recommendation,
            flexibilityScore
        };
    }
    // -------------------------------------------------------
    // BATTERY TOOL
    // -------------------------------------------------------
    async batteryTool(input, ctx) {
        ctx.logger.info("Battery Tool Running");
        let recommendation = "";
        let batteryScore = 0;
        if (input.battery_charge_percent > 80) {
            recommendation = "Battery Ready for Peak Hours";
            batteryScore = 95;
        }
        else if (input.battery_charge_percent > 40) {
            recommendation = "Reserve Battery";
            batteryScore = 60;
        }
        else {
            recommendation = "Recharge Battery";
            batteryScore = 20;
        }
        return {
            tool: "Battery Intelligence",
            batteryCharge: input.battery_charge_percent,
            recommendation,
            batteryScore
        };
    }
    // -------------------------------------------------------
    // FORECAST TOOL
    // -------------------------------------------------------
    async forecastTool(input, ctx) {
        ctx.logger.info("Forecast Tool Running");
        let recommendation = "";
        let sustainabilityScore = 0;
        if (input.renewable_forecast === "HIGH" &&
            input.electricity_price_forecast === "LOW") {
            recommendation =
                "Schedule AI training tomorrow.";
            sustainabilityScore = 96;
        }
        else if (input.renewable_forecast === "MEDIUM") {
            recommendation =
                "Run moderate AI workloads.";
            sustainabilityScore = 74;
        }
        else {
            recommendation =
                "Delay non-critical AI workloads.";
            sustainabilityScore = 42;
        }
        return {
            tool: "Forecast Engine",
            tomorrowTemperature: input.tomorrow_temperature,
            renewableForecast: input.renewable_forecast,
            electricityForecast: input.electricity_price_forecast,
            recommendation,
            sustainabilityScore
        };
    }
    // -------------------------------------------------------
    // MAINTENANCE TOOL
    // -------------------------------------------------------
    async maintenanceTool(input, ctx) {
        ctx.logger.info("Maintenance Tool Running");
        let overallHealth = "";
        let recommendation = "";
        let risk = "";
        const score = (input.cooling_health +
            input.battery_health +
            input.server_health) / 3;
        if (score >= 90) {
            overallHealth = "Excellent";
            recommendation =
                "No maintenance required.";
            risk = "LOW";
        }
        else if (score >= 70) {
            overallHealth = "Good";
            recommendation =
                "Schedule preventive maintenance this week.";
            risk = "MEDIUM";
        }
        else {
            overallHealth = "Critical";
            recommendation =
                "Immediate inspection required.";
            risk = "HIGH";
        }
        return {
            tool: "Maintenance AI",
            coolingHealth: input.cooling_health,
            batteryHealth: input.battery_health,
            serverHealth: input.server_health,
            infrastructureHealth: overallHealth,
            maintenanceRisk: risk,
            recommendation,
            maintenanceScore: Math.round(score)
        };
    }
    // -------------------------------------------------------
    // ESG TOOL
    // -------------------------------------------------------
    async esgTool(input, ctx) {
        ctx.logger.info("ESG Tool Running");
        const score = Math.round((input.carbon_reduction +
            input.renewable_energy +
            input.water_efficiency) / 3);
        let rating = "";
        let compliance = "";
        if (score >= 90) {
            rating = "AAA";
            compliance = "Excellent";
        }
        else if (score >= 75) {
            rating = "AA";
            compliance = "Good";
        }
        else if (score >= 60) {
            rating = "A";
            compliance = "Acceptable";
        }
        else {
            rating = "BBB";
            compliance = "Needs Improvement";
        }
        return {
            tool: "ESG Compliance",
            carbonReduction: input.carbon_reduction,
            renewableEnergy: input.renewable_energy,
            waterEfficiency: input.water_efficiency,
            esgScore: score,
            rating,
            compliance
        };
    }
    // -------------------------------------------------------
    // AI DECISION ENGINE
    // -------------------------------------------------------
    async decisionTool(input, ctx) {
        ctx.logger.info("Decision Engine Running");
        const overallScore = Math.round((input.weatherScore +
            input.energyScore +
            input.carbonScore +
            input.waterScore +
            input.batteryScore +
            input.forecastScore +
            input.maintenanceScore +
            input.esgScore) / 8);
        let decision = "";
        let confidence = "";
        let savings = "";
        let carbonImpact = "";
        if (overallScore >= 90) {
            decision = "Run Green AI Mode";
            confidence = "99%";
            savings = "$520/day";
            carbonImpact = "-26%";
        }
        else if (overallScore >= 75) {
            decision = "Balanced Sustainable Mode";
            confidence = "95%";
            savings = "$340/day";
            carbonImpact = "-18%";
        }
        else {
            decision = "Safe Infrastructure Mode";
            confidence = "90%";
            savings = "$180/day";
            carbonImpact = "-10%";
        }
        return {
            tool: "AI Decision Engine",
            optimizationScore: overallScore,
            finalDecision: decision,
            aiConfidence: confidence,
            estimatedSavings: savings,
            carbonReduction: carbonImpact,
            executiveSummary: [
                "Enable free-air cooling where possible.",
                "Use renewable energy first.",
                "Delay non-critical GPU workloads.",
                "Reserve batteries for peak pricing.",
                "Maintain ESG compliance."
            ]
        };
    }
    // -------------------------------------------------------
    // SOLAR TOOL
    // -------------------------------------------------------
    async solarTool(input, ctx) {
        ctx.logger.info("Solar Tool Running");
        let recommendation = "";
        let score = 0;
        switch (input.solar_generation) {
            case "high":
                recommendation = "Power Entire Cooling System";
                score = 95;
                break;
            case "medium":
                recommendation = "Support Grid";
                score = 60;
                break;
            default:
                recommendation = "Use Grid";
                score = 20;
        }
        return {
            tool: "Solar Intelligence",
            recommendation,
            solarScore: score
        };
    }
    // -------------------------------------------------------
    // MAINTENANCE RISK TOOL
    // -------------------------------------------------------
    async maintenanceRiskTool(input, ctx) {
        ctx.logger.info("Maintenance Risk Tool Running");
        let risk = "";
        let healthScore = input.equipment_health;
        if (healthScore > 85) {
            risk = "Healthy";
        }
        else if (healthScore > 60) {
            risk = "Monitor";
        }
        else {
            risk = "Immediate Maintenance Required";
        }
        return {
            tool: "Maintenance Intelligence",
            healthScore,
            risk
        };
    }
    // -------------------------------------------------------
    // ANOMALY TOOL
    // -------------------------------------------------------
    async anomalyTool(input, ctx) {
        ctx.logger.info("Anomaly Tool Running");
        let anomaly = false;
        let message = "All Systems Normal";
        if (input.temperature > 42 ||
            input.gpu_usage > 95) {
            anomaly = true;
            message = "Potential Cooling Failure Detected";
        }
        return {
            tool: "Anomaly Intelligence",
            anomaly,
            message
        };
    }
    // -------------------------------------------------------
    // DECISION ENGINE
    // -------------------------------------------------------
    async decisionEngine(input, ctx) {
        ctx.logger.info("Decision Engine Running");
        const optimizationIndex = Math.round((input.weatherScore +
            input.energyScore +
            (100 - input.waterRisk) +
            (100 - input.carbonScore) +
            input.workloadScore +
            (100 - input.forecastUrgency) +
            input.batteryScore +
            input.solarScore +
            input.healthScore) / 9);
        let recommendation = "Maintain Current Operations";
        const actions = [];
        const reasoning = [];
        // ------------------------------------
        // Water
        // ------------------------------------
        if (input.waterRisk > 70) {
            recommendation = "Reduce Liquid Cooling";
            actions.push("Enable Free-Air Cooling");
            reasoning.push("Water availability is low");
        }
        // ------------------------------------
        // Energy
        // ------------------------------------
        if (input.energyScore > 80) {
            actions.push("Switch to Battery / Solar");
            reasoning.push("Electricity price is high");
        }
        // ------------------------------------
        // Carbon
        // ------------------------------------
        if (input.carbonScore > 70) {
            actions.push("Prioritize Renewable Energy");
            reasoning.push("Grid carbon intensity is high");
        }
        // ------------------------------------
        // GPU
        if (input.workloadScore > 80) {
            actions.push("Shift Non-Critical AI Jobs");
            reasoning.push("GPU workload is flexible");
        }
        // ------------------------------------
        // Forecast
        if (input.forecastUrgency > 70) {
            actions.push("Act Before Conditions Worsen");
            reasoning.push("Forecast predicts higher operational risk");
        }
        // ------------------------------------
        // Maintenance
        if (input.healthScore < 60) {
            actions.push("Schedule Preventive Maintenance");
            reasoning.push("Equipment health decreasing");
        }
        // ------------------------------------
        // Anomaly
        if (input.anomaly) {
            actions.unshift("⚠ Immediate Maintenance Required");
            recommendation = "Critical Infrastructure Alert";
            reasoning.push("Anomaly detected");
        }
        // ------------------------------------
        const estimatedCostSaving = Math.round(optimizationIndex * 0.6);
        const estimatedWaterSaving = Math.round(optimizationIndex * 0.45);
        const estimatedCarbonReduction = Math.round(optimizationIndex * 0.40);
        // ------------------------------------
        return {
            optimizationIndex,
            recommendation,
            estimatedSavings: {
                cost: `${estimatedCostSaving}%`,
                water: `${estimatedWaterSaving}%`,
                carbon: `${estimatedCarbonReduction}%`
            },
            actions,
            reasoning
        };
    }
    async optimizeDatacenter(input, ctx) {
        ctx.logger.info("GreenOps Autonomous Optimization Started");
        const weather = await this.weatherTool({
            outside_temp_celsius: 29
        }, ctx);
        const energy = await this.energyTool({
            electricity_price: "high",
            solar_generation: "low"
        }, ctx);
        const carbon = await this.carbonTool({
            grid_carbon_intensity: "high"
        }, ctx);
        const water = await this.waterTool({
            water_availability: "medium"
        }, ctx);
        const workload = await this.workloadTool({
            gpu_usage_percent: 82
        }, ctx);
        const battery = await this.batteryTool({
            battery_charge_percent: 84
        }, ctx);
        const solar = await this.solarTool({
            solar_generation: "high"
        }, ctx);
        const forecast = await this.forecastTool({
            tomorrow_temperature: 28,
            renewable_forecast: "HIGH",
            electricity_price_forecast: "LOW"
        }, ctx);
        const maintenance = await this.maintenanceTool({
            cooling_health: 95,
            battery_health: 91,
            server_health: 94
        }, ctx);
        const esg = await this.esgTool({
            carbon_reduction: 86,
            renewable_energy: 91,
            water_efficiency: 84
        }, ctx);
        const decision = await this.decisionTool({
            weatherScore: weather.coolingEfficiencyScore,
            energyScore: energy.costImpactScore,
            carbonScore: carbon.carbonImpactScore,
            waterScore: water.waterRiskScore,
            batteryScore: battery.batteryScore,
            forecastScore: forecast.sustainabilityScore,
            maintenanceScore: maintenance.maintenanceScore,
            esgScore: esg.esgScore
        }, ctx);
        return {
            status: "SUCCESS",
            timestamp: new Date().toISOString(),
            pipeline: [
                weather,
                energy,
                carbon,
                water,
                workload,
                battery,
                solar,
                forecast,
                maintenance,
                esg,
                decision
            ],
            finalDecision: decision
        };
    }
}
__decorate([
    Tool({
        name: "weather_tool",
        description: "Analyze outside weather for sustainable cooling.",
        inputSchema: z.object({
            outside_temp_celsius: z.number()
        })
    }),
    Widget("greenops-dashboard"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "weatherTool", null);
__decorate([
    Tool({
        name: "energy_tool",
        description: "Optimize electricity usage.",
        inputSchema: z.object({
            electricity_price: z.enum([
                "low",
                "medium",
                "high"
            ]),
            solar_generation: z.enum([
                "low",
                "medium",
                "high"
            ])
        })
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "energyTool", null);
__decorate([
    Tool({
        name: "water_tool",
        description: "Analyze cooling water availability.",
        inputSchema: z.object({
            water_availability: z.enum([
                "low",
                "medium",
                "high"
            ])
        })
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "waterTool", null);
__decorate([
    Tool({
        name: "carbon_tool",
        description: "Estimate environmental impact.",
        inputSchema: z.object({
            grid_carbon_intensity: z.enum([
                "low",
                "medium",
                "high"
            ])
        })
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "carbonTool", null);
__decorate([
    Tool({
        name: "workload_tool",
        description: "Analyze GPU workload flexibility.",
        inputSchema: z.object({
            gpu_usage_percent: z.number()
        })
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "workloadTool", null);
__decorate([
    Tool({
        name: "battery_tool",
        description: "Recommend battery usage.",
        inputSchema: z.object({
            battery_charge_percent: z.number()
        })
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "batteryTool", null);
__decorate([
    Tool({
        name: "forecast_tool",
        description: "Predict sustainability conditions for the next 24 hours.",
        inputSchema: z.object({
            tomorrow_temperature: z.number(),
            renewable_forecast: z.enum([
                "LOW",
                "MEDIUM",
                "HIGH"
            ]),
            electricity_price_forecast: z.enum([
                "LOW",
                "MEDIUM",
                "HIGH"
            ])
        })
    }),
    Widget("greenops-dashboard"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "forecastTool", null);
__decorate([
    Tool({
        name: "maintenance_tool",
        description: "Predict infrastructure health and maintenance requirements.",
        inputSchema: z.object({
            cooling_health: z.number(),
            battery_health: z.number(),
            server_health: z.number()
        })
    }),
    Widget("greenops-dashboard"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "maintenanceTool", null);
__decorate([
    Tool({
        name: "esg_tool",
        description: "Evaluate Environmental, Social and Governance sustainability compliance.",
        inputSchema: z.object({
            carbon_reduction: z.number(),
            renewable_energy: z.number(),
            water_efficiency: z.number()
        })
    }),
    Widget("greenops-dashboard"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "esgTool", null);
__decorate([
    Tool({
        name: "decision_tool",
        description: "Generate the final autonomous optimization strategy.",
        inputSchema: z.object({
            weatherScore: z.number(),
            energyScore: z.number(),
            carbonScore: z.number(),
            waterScore: z.number(),
            batteryScore: z.number(),
            forecastScore: z.number(),
            maintenanceScore: z.number(),
            esgScore: z.number()
        })
    }),
    Widget("greenops-dashboard"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "decisionTool", null);
__decorate([
    Tool({
        name: "solar_tool",
        description: "Analyze solar generation.",
        inputSchema: z.object({
            solar_generation: z.enum([
                "low",
                "medium",
                "high"
            ])
        })
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "solarTool", null);
__decorate([
    Tool({
        name: "maintenance_risk_tool",
        description: "Predict maintenance risk.",
        inputSchema: z.object({
            equipment_health: z.number()
        })
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "maintenanceRiskTool", null);
__decorate([
    Tool({
        name: "anomaly_tool",
        description: "Detect abnormal operating conditions.",
        inputSchema: z.object({
            temperature: z.number(),
            gpu_usage: z.number()
        })
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "anomalyTool", null);
__decorate([
    Tool({
        name: "decision_engine",
        description: "Central AI engine that combines all infrastructure intelligence and generates an optimization strategy.",
        inputSchema: z.object({
            weatherScore: z.number(),
            energyScore: z.number(),
            waterRisk: z.number(),
            carbonScore: z.number(),
            workloadScore: z.number(),
            forecastUrgency: z.number(),
            batteryScore: z.number(),
            solarScore: z.number(),
            healthScore: z.number(),
            anomaly: z.boolean()
        })
    }),
    Widget("greenops-dashboard"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "decisionEngine", null);
__decorate([
    Tool({
        name: "optimize_datacenter",
        description: "Autonomously orchestrates every GreenOps intelligence module.",
        inputSchema: z.object({})
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopstools.prototype, "optimizeDatacenter", null);
//# sourceMappingURL=greenops.tools.js.map