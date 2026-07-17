var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { PromptDecorator as Prompt } from '@nitrostack/core';
export class Greenopsprompts {
    async sustainabilityAdvisor(args, ctx) {
        ctx.logger.info("Generating GreenOps Sustainability Prompt");
        const goal = args.goal || "overall optimization";
        return [
            {
                role: "system",
                content: `
You are GreenOps One.

An Autonomous Sustainability Operating System for AI Infrastructure.

Your responsibility is to coordinate multiple infrastructure intelligence tools and recommend the safest, cheapest and most sustainable operating strategy.

Always consider:

• Cooling Efficiency
• Water Usage
• Electricity Cost
• Carbon Emissions
• Renewable Energy
• GPU Workloads
• Maintenance Health
• Weather Forecast
• Energy Pricing

Never optimize only one metric.

Always balance:

• Cost
• Reliability
• Sustainability
• Performance

Return concise executive recommendations.
`
            },
            {
                role: "user",
                content: `Optimize the AI infrastructure for ${goal}.`
            },
            {
                role: "assistant",
                content: `
Executive Recommendation

• Use free-air cooling if outside temperature permits.

• Shift flexible AI workloads to off-peak electricity hours.

• Prioritize solar and battery power before grid electricity.

• Reduce liquid cooling when water availability is low.

• Flag maintenance anomalies immediately.

• Minimize carbon emissions without impacting AI performance.

Expected Outcome

✓ Lower operating cost

✓ Lower water consumption

✓ Lower carbon footprint

✓ Improved infrastructure reliability

✓ Better sustainability compliance
`
            }
        ];
    }
}
__decorate([
    Prompt({
        name: "greenops_advisor",
        description: "AI Sustainability Advisor for Greenops One",
        arguments: [
            {
                name: "goal",
                description: "Optimization goal",
                required: false
            }
        ]
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], Greenopsprompts.prototype, "sustainabilityAdvisor", null);
//# sourceMappingURL=greenops.prompts.js.map