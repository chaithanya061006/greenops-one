import { ResourceDecorator as Resource, ExecutionContext } from '@nitrostack/core';

export class Greenopsresources {

  @Resource({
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
  })

  async getSustainabilityGuide(uri: string, ctx: ExecutionContext) {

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