import { McpApp, Module, ConfigModule } from '@nitrostack/core';
import { GreenopsModule } from './modules/Greenops/greenops.module.js';
import { SystemHealthCheck } from './health/system.health.js';

@McpApp({
  module: AppModule,
  server: {
    name: 'greenops-one',
    version: '1.0.0'
  },
  logging: {
    level: 'info'
  }
})

@Module({
  name: 'app',
  description: 'GreenOps One MCP Server',
  imports: [
    ConfigModule.forRoot(),
    GreenopsModule
  ],
  providers: [
    SystemHealthCheck
  ]
})

export class AppModule {}