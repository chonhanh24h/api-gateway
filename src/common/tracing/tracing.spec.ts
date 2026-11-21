import { Request, Response } from 'express';
import { TracingContext } from './tracing.context';
import { TracingClientSerializer } from './tracing-client.serializer';
import { HttpTracingMiddleware } from '../middleware/http-tracing.middleware';
import { AppLogger } from '../logger/app.logger';

describe('Gateway Tracing & Client Serializer', () => {
  it('should inject traceId into outgoing TCP packet', () => {
    const serializer = new TracingClientSerializer();
    const traceId = 'gateway-origin-trace-123';

    TracingContext.run({ traceId }, () => {
      const packet = {
        pattern: { cmd: 'get_all_posts' },
        data: { page: 1 },
        id: 'req-packet-id',
      };

      const serialized = serializer.serialize(packet) as {
        id: string;
        pattern: Record<string, unknown>;
        data: Record<string, unknown>;
        trace: { traceId: string; userId?: string; timestamp: number };
      };

      expect(serialized.id).toBe('req-packet-id');
      expect(serialized.pattern).toEqual({ cmd: 'get_all_posts' });
      expect(serialized.data).toEqual({ page: 1 });
      expect(serialized.trace).toBeDefined();
      expect(serialized.trace.traceId).toBe(traceId);
    });
  });

  it('HttpTracingMiddleware should read x-request-id from request header or generate new', () => {
    const logger = new AppLogger('api-gateway');
    const middleware = new HttpTracingMiddleware(logger);

    const mockReq = {
      headers: {
        'x-request-id': 'custom-client-request-id-456',
      },
      method: 'GET',
      originalUrl: '/api/posts',
      ip: '127.0.0.1',
    } as unknown as Request;

    const mockRes = {
      setHeader: jest.fn(),
      on: jest.fn(),
      statusCode: 200,
    } as unknown as Response;

    const nextFn = jest.fn(() => {
      expect(TracingContext.getTraceId()).toBe('custom-client-request-id-456');
    });

    middleware.use(mockReq, mockRes, nextFn);

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(mockRes.setHeader).toHaveBeenCalledWith(
      'x-request-id',
      'custom-client-request-id-456',
    );
    expect(nextFn).toHaveBeenCalledTimes(1);
  });
});
