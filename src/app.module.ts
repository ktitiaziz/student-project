import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoursModule } from './cours/cours.module';
import { EtudiantModule } from './etudiant/etudiant.module';
import { CoursEtudiantModule } from './cours-etudiant/cours-etudiant.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: Number(config.get('DB_PORT', 3306)),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),
        // MySQL 8 caching_sha2_password over a non-TLS connection needs the server's RSA key.
        // Only enable this for a local/dev database (e.g. the docker-compose one).
        extra: {
          allowPublicKeyRetrieval: config.get('DB_ALLOW_PUBLIC_KEY_RETRIEVAL') === 'true',
        },
        autoLoadEntities: true,
        synchronize: true, // dev only: creates/updates tables from the entities
      }),
    }),
    CoursModule,
    EtudiantModule,
    CoursEtudiantModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
