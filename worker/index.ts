import { HttpError, json } from './http';
import { pronunciation, wordRootsRoute } from './word-roots';

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;
    if (!path.startsWith('/api/')) return env.ASSETS.fetch(request);

    try {
      if (!['GET', 'POST'].includes(request.method))
        throw new HttpError(405, '不支持此请求方式。');
      if (request.method === 'POST') {
        if (request.headers.get('origin') !== url.origin)
          throw new HttpError(403, '请求来源不正确。');
        if (!request.headers.get('content-type')?.startsWith('application/json'))
          throw new HttpError(415, '需要 JSON 格式。');
      }

      if (path === '/api/health' && request.method === 'GET') {
        return json({ ok: true, app: 'etyma', aiReady: !!env.GOOGLE_API_KEY });
      }
      if (path === '/api/pronunciation' && request.method === 'GET') {
        return json(await pronunciation(request, env), 200, {
          'Cache-Control': 'public, max-age=86400',
        });
      }
      if (path === '/api/word-roots' || path.startsWith('/api/word-roots/')) {
        ctx.waitUntil(
          env.DB.prepare('DELETE FROM limits WHERE expires<?')
            .bind(Math.floor(Date.now() / 1000))
            .run()
            .catch(() => {}),
        );
        return await wordRootsRoute(request, env);
      }

      throw new HttpError(404, '接口不存在。');
    } catch (error) {
      if (error instanceof HttpError) {
        return json(
          { error: error.message, ...(error.code ? { code: error.code } : {}) },
          error.status,
        );
      }
      console.error(
        JSON.stringify({
          event: 'api_error',
          path,
          type: error instanceof Error ? error.name : 'unknown',
        }),
      );
      return json({ error: '服务暂时不可用，请稍后重试。' }, 503);
    }
  },
} satisfies ExportedHandler<Env>;
