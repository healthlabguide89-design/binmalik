import crypto from 'node:crypto';

const COOKIE = 'alu_admin_session';
const MAX_AGE = 8 * 60 * 60;
const json = (statusCode, body, extraHeaders = {}) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders },
  body: JSON.stringify(body),
});
const safeEqual = (a, b) => {
  const aa = Buffer.from(String(a ?? ''));
  const bb = Buffer.from(String(b ?? ''));
  return aa.length === bb.length && crypto.timingSafeEqual(aa, bb);
};
const sign = value => crypto.createHmac('sha256', process.env.SESSION_SECRET).update(value).digest('base64url');
const cookieValue = header => {
  const pair = (header || '').split(';').map(v => v.trim()).find(v => v.startsWith(`${COOKIE}=`));
  return pair ? decodeURIComponent(pair.slice(COOKIE.length + 1)) : '';
};
const validSession = token => {
  if (!token || !process.env.SESSION_SECRET) return false;
  const [payload, signature] = token.split('.');
  if (!payload || !signature || !safeEqual(sign(payload), signature)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.exp > Math.floor(Date.now() / 1000) && data.role === 'admin';
  } catch { return false; }
};

export async function handler(event) {
  const method = event.httpMethod;
  const action = event.queryStringParameters?.action || (method === 'POST' ? 'login' : 'me');
  const clearCookie = `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`;

  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) {
    return json(503, { error: 'Admin login is not configured. Add ADMIN_USERNAME, ADMIN_PASSWORD and SESSION_SECRET in Netlify environment variables, then redeploy.' });
  }

  if (action === 'logout') return json(200, { ok: true }, { 'Set-Cookie': clearCookie });
  if (action === 'me') {
    const authenticated = validSession(cookieValue(event.headers.cookie || event.headers.Cookie));
    return json(authenticated ? 200 : 401, { authenticated });
  }
  if (action !== 'login' || method !== 'POST') return json(405, { error: 'Method not allowed' });

  let body;
  try { body = JSON.parse(event.body || '{}'); } catch { return json(400, { error: 'Invalid request' }); }
  const usernameOk = safeEqual(body.username, process.env.ADMIN_USERNAME);
  const passwordOk = safeEqual(body.password, process.env.ADMIN_PASSWORD);
  if (!usernameOk || !passwordOk) return json(401, { error: 'Incorrect username or password.' });

  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp: Math.floor(Date.now() / 1000) + MAX_AGE })).toString('base64url');
  const token = `${payload}.${sign(payload)}`;
  const cookie = `${COOKIE}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${MAX_AGE}`;
  return json(200, { authenticated: true }, { 'Set-Cookie': cookie });
}
