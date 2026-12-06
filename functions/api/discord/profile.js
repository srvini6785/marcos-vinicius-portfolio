import {safeAvatar} from '../../../src/js/profile.js';

const TARGET_USER_ID = '1391275957121192037';
const DEFAULT_USERNAME = 'nlyny';
const MAX_STALE_AGE = 8 * 60 * 1000;
const VALID_STATUSES = new Set(['online', 'idle', 'dnd', 'offline']);
const VALID_CONNECTIONS = new Set(['live', 'stale', 'waiting', 'unavailable']);

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function emptyProfile(connection = 'waiting') {
  return {
    userId: TARGET_USER_ID,
    username: DEFAULT_USERNAME,
    displayName: null,
    avatar: null,
    status: null,
    activity: null,
    updatedAt: null,
    connection,
  };
}

function safeString(value, limit) {
  return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, limit) || null : null;
}

export async function onRequestGet({ env }) {
  if (!env.PROFILE_KV) return jsonResponse(emptyProfile('unavailable'));

  try {
    const profile = await env.PROFILE_KV.get('discord-profile', 'json');
    if (!profile) return jsonResponse(emptyProfile());

    const age = profile.updatedAt ? Date.now() - Date.parse(profile.updatedAt) : Number.POSITIVE_INFINITY;
    const connection = !Number.isFinite(age) || age < -30_000 || age >= MAX_STALE_AGE ? 'stale' : VALID_CONNECTIONS.has(profile.connection) ? profile.connection : 'waiting';

    return jsonResponse({
      ...emptyProfile(connection),
      username: safeString(profile.username, 32) || DEFAULT_USERNAME,
      displayName: safeString(profile.displayName, 64),
      avatar: safeAvatar(profile.avatar) || null,
      status: connection === 'live' && VALID_STATUSES.has(profile.status) ? profile.status : null,
      activity: connection === 'live' && profile.status !== 'offline' ? safeString(profile.activity, 100) : null,
      updatedAt: typeof profile.updatedAt === 'string' ? profile.updatedAt : null,
    });
  } catch {
    return jsonResponse(emptyProfile('unavailable'));
  }
}

export async function onRequestPost({ request, env }) {
  const expectedSecret = env.PROFILE_INGEST_SECRET;
  const authorization = request.headers.get('Authorization') || '';
  if (!expectedSecret || authorization !== `Bearer ${expectedSecret}`) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }
  if (!env.PROFILE_KV) return jsonResponse({ error: 'Unavailable' }, 503);

  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return jsonResponse({ error: 'Invalid content type' }, 415);
  }

  const contentLength = Number.parseInt(request.headers.get('Content-Length') || '0', 10);
  if (Number.isFinite(contentLength) && contentLength > 4_096) {
    return jsonResponse({ error: 'Payload too large' }, 413);
  }

  let input;
  try {
    const reader = request.body.getReader();
    const decoder = new TextDecoder('utf-8', { fatal: true });
    let raw = '', size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        void reader.cancel().catch(() => {});
        return jsonResponse({ error: 'Payload too large' }, 413);
      }
      raw += decoder.decode(value, {stream:true});
    }
    input = JSON.parse(raw + decoder.decode());
  } catch {
    return jsonResponse({ error: 'Invalid JSON' }, 400);
  }

  if (!input || input.userId !== TARGET_USER_ID || !VALID_CONNECTIONS.has(input.connection)) {
    return jsonResponse({ error: 'Unexpected profile' }, 400);
  }

  const connection = VALID_CONNECTIONS.has(input.connection) ? input.connection : 'waiting';
  const profile = {
    userId: TARGET_USER_ID,
    username: safeString(input.username, 32) || DEFAULT_USERNAME,
    displayName: safeString(input.displayName, 64),
    avatar: safeAvatar(input.avatar) || null,
    status: VALID_STATUSES.has(input.status) ? input.status : null,
    activity: safeString(input.activity, 100),
    updatedAt: new Date().toISOString(),
    connection,
  };

  try {
    await env.PROFILE_KV.put('discord-profile', JSON.stringify(profile), {expirationTtl: 900});
    return jsonResponse({ saved: true, updatedAt: profile.updatedAt }, 202);
  } catch {
    return jsonResponse({ error: 'Could not save profile' }, 503);
  }
}
