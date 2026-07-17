var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ResourceDecorator as Resource } from '@nitrostack/core';
export class Greenopsresources {
    async getSustainabilityGuide(uri, ctx) {
        ctx.logger.info("Loading GreenOps Sustainability Guide");
        const guide = {
            title: "GreenOps Sustainability Guide",
            recommendations: [
                {
                    category: "Cooling",
                    recommendation: "Use free-air cooling when ambient temperature is below 30°C."
                },
                {
                    category: "Energy",
                    recommendation: "Prioritize solar or battery power during peak electricity pricing."
                },
                {
                    category: "Water",
                    recommendation: "Reduce liquid cooling when water availability becomes limited."
                },
                {
                    category: "Carbon",
                    recommendation: "Prefer renewable energy to reduce carbon emissions."
                },
                {
                    category: "Maintenance",
                    recommendation: "Monitor cooling equipment health continuously to avoid failures."
                },
                {
                    category: "AI Workloads",
                    recommendation: "Delay non-critical GPU jobs during high energy prices."
                }
            ]
        };
        return {
            contents: [
                {
                    uri,
                    mimeType: "application/json",
                    text: JSON.stringify(guide, null, 2)
                }
            ]
        };
    }
}
__decorate([
    Resource({
        uri: 'greenops://sustainability-guide',
        name: 'GreenOps Sustainability Guide',
        description: 'Best practices for optimizing AI infrastructure sustainability.',
        mimeType: 'application/json',
        examples: {
            response: {
                title: "GreenOps Sustainability Guide",
                recommendations: [
                    "Use free-air cooling whenever outside temperature is below 30°C.",
                    "Shift flexible AI workloads to off-peak energy hours.",
                    "Prefer renewable energy whenever available.",
                    "Reduce liquid cooling when water availability is low.",
                    "Perform predictive maintenance to avoid cooling failures."
                ]
            }
        }
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], Greenopsresources.prototype, "getSustainabilityGuide", null);
//# sourceMappingURL=greenops.resources.js.map