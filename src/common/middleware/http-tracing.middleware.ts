import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'node:crypto';
import { TracingContext } from '../tracing/tracing.context';
import { AppLogger } from '../logger/app.logger';

interface RequestWithUser extends Request {
  user?: {
    userId?: string;
    id?: string;
  };
}

@Injectable()
export class HttpTracingMiddleware implements NestMiddleware {
  constructor(private readonly logger: AppLogger) {}

  use(req: Request, res: Response, next: NextFunction) {
    const traceId =
      (req.headers['x-request-id'] as string) ||
      (req.headers['x-trace-id'] as string) ||
      randomUUID();

    res.setHeader('x-request-id', traceId);

    const reqWithUser = req as RequestWithUser;
    const userId = reqWithUser.user?.userId || reqWithUser.user?.id;
    const start = Date.now();

    TracingContext.run({ traceId, userId }, () => {
      res.on('finish', () => {
        const durationMs = Date.now() - start;
        const statusCode = res.statusCode;
        const msg = `${req.method} ${req.originalUrl} ${statusCode} - ${durationMs}ms`;

        const logData = {
          method: req.method,
          url: req.originalUrl,
          statusCode,
          durationMs,
          ip: req.ip,
          userAgent: req.headers['user-agent'],
        };

        if (statusCode >= 500) {
          this.logger.error({ ...logData, message: msg }, undefined, 'HTTP');
        } else if (statusCode >= 400) {
          this.logger.warn({ ...logData, message: msg }, 'HTTP');
        } else {
          this.logger.log({ ...logData, message: msg }, 'HTTP');
        }
      });

      next();
    });
  }
}
