import { mkdir, writeFile } from 'node:fs/promises';

const AUTH_URL = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1';
const API_KEY = 'demo-api-key';
const PASSWORD = 'haslo123';

const USERS = [
  { name: 'Anna', email: 'anna@example.com' },
  { name: 'Bartek', email: 'bartek@example.com' },
  { name: 'Celina', email: 'celina@example.com' }
];

async function call(endpoint, body) {
  const res = await fetch(`${AUTH_URL}/accounts:${endpoint}?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  return { ok: res.ok, data: await res.json() };
}

async function ensureUser({ name, email }) {
  const payload = { email, password: PASSWORD, returnSecureToken: true };
  let { ok, data } = await call('signUp', payload);

  if (!ok && data.error?.message === 'EMAIL_EXISTS') {
    ({ ok, data } = await call('signInWithPassword', payload));
  }
  if (!ok) {
    throw new Error(`${email}: ${data.error?.message ?? 'nieznany błąd'}`);
  }

  await call('update', { idToken: data.idToken, displayName: name });
  return { name, email, uid: data.localId };
}

try {
  const users = [];
  for (const user of USERS) {
    users.push(await ensureUser(user));
  }
  const publicDir = new URL('../public/', import.meta.url);
  await mkdir(publicDir, { recursive: true });
  await writeFile(new URL('users.json', publicDir), JSON.stringify(users, null, 2));
  console.table(users);
  console.log('Zapisano public/users.json');
} catch (err) {
  console.error('Nie udało się utworzyć użytkowników. Czy emulatory są uruchomione?');
  console.error(err.message);
  process.exit(1);
}
