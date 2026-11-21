import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthController } from './auth/auth.controller';
import { CategoriesController } from './categories/categories.controller';
import { CitiesController } from './cities/cities.controller';
import { PostsController } from './posts/posts.controller';
import { MessagesController } from './messages/messages.controller';
import { UsersController } from './users/users.controller';
import { JwtStrategy } from './auth/jwt.strategy';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { HealthModule } from './health/health.module';
import { LoggerModule } from './common/logger/logger.module';
import { HttpTracingMiddleware } from './common/middleware/http-tracing.middleware';
import { TracingClientSerializer } from './common/tracing/tracing-client.serializer';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    LoggerModule.forRoot('api-gateway'),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '7d' },
      }),
      inject: [ConfigService],
    }),
    HealthModule,
    ClientsModule.registerAsync([
      {
        name: 'AUTH_SERVICE',
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('AUTH_SERVICE_HOST'),
            port: configService.get<number>('AUTH_SERVICE_PORT'),
            serializer: new TracingClientSerializer(),
          },
        }),
        inject: [ConfigService],
      },
      {
        name: 'CORE_SERVICE',
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('CORE_SERVICE_HOST'),
            port: configService.get<number>('CORE_SERVICE_PORT'),
            serializer: new TracingClientSerializer(),
          },
        }),
        inject: [ConfigService],
      },
      {
        name: 'POST_SERVICE',
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('POST_SERVICE_HOST'),
            port: configService.get<number>('POST_SERVICE_PORT'),
            serializer: new TracingClientSerializer(),
          },
        }),
        inject: [ConfigService],
      },
      {
        name: 'USER_SERVICE',
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('USER_SERVICE_HOST'),
            port: configService.get<number>('USER_SERVICE_PORT'),
            serializer: new TracingClientSerializer(),
          },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
  controllers: [
    AppController,
    AuthController,
    CategoriesController,
    CitiesController,
    PostsController,
    MessagesController,
    UsersController,
  ],
  providers: [AppService, JwtStrategy, JwtAuthGuard, RolesGuard],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(HttpTracingMiddleware).forRoutes('*');
  }
}
