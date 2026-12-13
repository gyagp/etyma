export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
  }
}

async function request(
  path: string,
  body?: unknown,
  signal?: AbortSignal,
  binary = false,
): Promise<unknown> {
  const headers: Record<string, string> =
    body === undefined ? {} : { 'Content-Type': 'application/json' };
  const response = await fetch('/api' + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: 'same-origin',
    signal,
  });
  if (response.ok && binary) {
    if (!response.headers.get('content-type')?.startsWith('image/')) {
      await response.body?.cancel();
      throw new Error('插图返回格式不正确。');
    }
    return response.blob();
  }
  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error('服务暂时无法连接，请稍后重试。');
  }
  if (!response.ok) {
    throw new ApiError(
      typeof data === 'object' && data && 'error' in data && typeof data.error === 'string'
        ? data.error
        : '请求未成功，请重试。',
      response.status,
      typeof data === 'object' && data && 'code' in data && typeof data.code === 'string'
        ? data.code
        : undefined,
    );
  }
  return data;
}

export async function api<T>(path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  return (await request(path, body, signal)) as T;
}

export async function apiImage(path: string, signal?: AbortSignal): Promise<Blob> {
  return (await request(path, undefined, signal, true)) as Blob;
}
