import { Controller, Get, Inject } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller()
export class AppController {
  // Inyectamos el DataSource de TypeORM para ejecutar consultas
  constructor(private readonly dataSource: DataSource) {}

  @Get('db-check')
  async dbCheck() {
    try {
      // Intenta ejecutar una consulta simple para verificar la conexión
      await this.dataSource.query('SELECT 1');
      return { connected: true, message: 'Database connection successful' };
    } catch (e) {
      console.error('DB Check failed:', e.message);
      return { connected: false, error: 'Database connection failed' };
    }
  }

  @Get('health')
  health() {
    return { status: 'ok', uptime: process.uptime() };
  }
}