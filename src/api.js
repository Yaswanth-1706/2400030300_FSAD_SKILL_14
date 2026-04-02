const API_BASE_URL = 'http://localhost:8080';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const body = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message = typeof body === 'string' ? body : body?.message || body?.error || 'Request failed';
    throw new Error(message);
  }

  return body;
}

export async function registerUser(payload) {
  return request('/api/users/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function loginUser(payload) {
  return request('/api/users/login', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function fetchUserById(userId) {
  return request(`/api/users/${userId}`);
}

export function extractUserId(response, fallbackUserId) {
  if (response == null) {
    return fallbackUserId || '';
  }

  if (typeof response === 'string' || typeof response === 'number') {
    return fallbackUserId ? String(fallbackUserId) : String(response);
  }

  return String(
    response.userId ??
      response.id ??
      response.user?.id ??
      response.data?.userId ??
      fallbackUserId ??
      ''
  );
}
