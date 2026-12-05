# Zadanie 6. Prywatny schowek zdjęć (Vue.js + Firebase Storage)

Aplikacja Vue 3 działająca na emulatorach Firebase (Authentication i Storage).
Zalogowany użytkownik może umieszczać zdjęcia w katalogu `/pictures/{uid}/`, pobierać je i usuwać.
Reguły w `storage.rules` blokują wszelki dostęp do katalogów innych użytkowników.

## Uruchomienie

Potrzebne są trzy okna terminala (PowerShell), wszystkie w katalogu `zad6`.

1. Instalacja zależności (jednorazowo):

   ```powershell
   npm install
   ```

2. Emulatory (okno 1, zostaje otwarte):

   ```powershell
   .\start-emulators.ps1
   ```

3. Użytkownicy testowi (okno 2, po komunikacie „All emulators ready”):

   ```powershell
   npm run seed
   ```

   Tworzy użytkowników `anna@example.com`, `bartek@example.com`, `celina@example.com` z hasłem `haslo123`.
   Emulator nie zapisuje danych, więc polecenie trzeba powtórzyć po każdym ponownym uruchomieniu emulatorów.

4. Aplikacja (okno 3):

   ```powershell
   npm run dev
   ```

Adresy:

- aplikacja: http://127.0.0.1:5173
- Emulator UI: http://127.0.0.1:4000

## Struktura

- `storage.rules` – reguły bezpieczeństwa Storage
- `firebase.json` – konfiguracja emulatorów
- `scripts/seed-users.mjs` – tworzenie trzech stałych użytkowników
- `src/firebase.js` – konfiguracja Firebase i połączenie z emulatorami
- `src/components/LoginPanel.vue` – logowanie przez wybór użytkownika z listy
- `src/components/PhotoGallery.vue` – dodawanie, podgląd, pobieranie i usuwanie zdjęć
- `src/components/AccessTest.vue` – próby dostępu do katalogu innego użytkownika
