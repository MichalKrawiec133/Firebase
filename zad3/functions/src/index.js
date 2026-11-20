const { onCall } = require('firebase-functions/v2/https');


exports.getCourseInfo = onCall({ region: 'europe-west1' }, async () => ({
  title: 'Przykładowy katalog kursów',
  source: 'Cloud Function (emulator)',
  courses: [
    {
      id: 'web-101',
      name: 'Podstawy tworzenia stron internetowych',
      lecturer: 'dr Anna Nowak',
      duration: '30 godzin',
      level: 'Początkujący'
    },
    {
      id: 'db-204',
      name: 'Bazy danych w aplikacjach webowych',
      lecturer: 'mgr Jan Kowalski',
      duration: '24 godziny',
      level: 'Średniozaawansowany'
    },
    {
      id: 'cloud-310',
      name: 'Aplikacje chmurowe z Firebase',
      lecturer: 'dr inż. Maria Wiśniewska',
      duration: '18 godzin',
      level: 'Średniozaawansowany'
    }
  ]
}));
