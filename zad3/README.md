# Zadanie 3. Praca z Emulatorami

## Zakres

- Frontend w Vue 3 i Vite.
- Backend jako callable Cloud Function `getCourseInfo`.
- Funkcja zwraca trzy statyczne rekordy kursów, które frontend pobiera i prezentuje.
- Firebase Emulator Suite uruchamia lokalnie Cloud Functions, Cloud Firestore, Cloud Storage i Hosting.
- Projekt używa identyfikatora `demo-firebase-task`, więc nie odwołuje się do zasobów produkcyjnego projektu.

Firestore i Storage są skonfigurowane w emulatorach, ale nie są używane przez funkcję. Reguły obu usług blokują dostęp do danych.

## Wymagania

- Node.js 22 lub nowszy
- npm
- Firebase CLI
- Java 21 lub nowsza (emulator Firestore i Storage)

## Instalacja

W PowerShell przejdź do katalogu `zad2` i zainstaluj zależności:

```powershell
cd "E:\source\repos\studia sem 3\Firebase\zad3"
npm --prefix frontend install
npm --prefix functions install
```

## Budowanie i uruchomienie emulatorów

Najpierw zbuduj frontend, a następnie uruchom emulator Hosting razem z wymaganymi emulatorami backendu:

```powershell
npm --prefix frontend run build
firebase emulators:start --project demo-firebase-task --only hosting,functions,firestore,storage
```

Adresy domyślne:

- Aplikacja Vue przez Hosting Emulator: http://127.0.0.1:5000
- Firebase Emulator Suite UI: http://127.0.0.1:4000
- Functions Emulator: port `5001`
- Firestore Emulator: port `8080`
- Storage Emulator: port `9199`

Po otwarciu strony Vue automatycznie wywołuje `getCourseInfo` w emulatorze Functions i pokazuje kursy. Przycisk „Pobierz dane ponownie” ponawia wywołanie.

## Schemat przepływu

```text
Przeglądarka (Vue)
      │ httpsCallable: getCourseInfo
      ▼
Cloud Functions Emulator :5001
      │ statyczny obiekt JSON
      ▼
Przeglądarka wyświetla karty kursów

Firestore Emulator :8080       Storage Emulator :9199
skonfigurowany, bez odczytu     skonfigurowany, bez odczytu
ani zapisu w tej aplikacji      ani zapisu w tej aplikacji
```

## Materiał do dokumentacji

W sprawozdaniu warto pokazać: strukturę projektu, konfigurację `firebase.json`, uruchomione emulatory z ich portami, frontend po pobraniu danych, oraz log wywołania funkcji w Emulator Suite UI. Nie umieszczaj na zrzutach tokenów ani danych konta.

