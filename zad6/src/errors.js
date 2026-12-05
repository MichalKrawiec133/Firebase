// Czytelne komunikaty dla błędów Firebase.
const MESSAGES = {
  'storage/unauthorized': 'Brak dostępu - operacja zablokowana przez reguły bezpieczeństwa Storage.',
  'storage/object-not-found': 'Plik nie istnieje.',
  'storage/unauthenticated': 'Użytkownik nie jest zalogowany.',
  'auth/invalid-credential': 'Nieprawidłowy e-mail lub hasło.',
  'auth/user-not-found': 'Użytkownik nie istnieje. Uruchom npm run seed.',
  'auth/network-request-failed': 'Brak połączenia z emulatorem Authentication.'
};

export function describeError(err) {
  const text = MESSAGES[err?.code] ?? err?.message ?? String(err);
  return err?.code ? `${text} (${err.code})` : text;
}
