import { Module } from '@nitrostack/core';
import { Greenopstools } from './greenops.tools.js';
import { Greenopsresources } from './greenops.resources.js';
import { Greenopsprompts } from './greenops.prompts.js';

@Module({
  name: 'greenops-one',
  description:
    'GreenOps One is an Autonomous Sustainability Operating System for AI Infrastructure that orchestrates weather, energy, water, carbon, workload, forecasting, maintenance, and optimization intelligence to deliver real-time AI-powered operational decisions for greener, more efficient, and cost-effective data centers.',
  controllers: [
    Greenopstools,
    Greenopsresources,
    Greenopsprompts
  ]
})
export class GreenopsModule {}