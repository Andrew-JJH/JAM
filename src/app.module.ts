import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      // 'db' es el nombre del servicio en docker-compose.yml
      host: process.env.DB_HOST || 'localhost', 
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.POSTGRES_USER || 'nestuser',
      password: process.env.POSTGRES_PASSWORD || 'nestpass',
      database: process.env.POSTGRES_DB || 'nestdb',
      autoLoadEntities: true,
      synchronize: true, // Usar solo en desarrollo
    }),
  ],
  controllers: [AppController],
})
export class AppModule {}