<template>
  <section class="card">
    <h2>Test reguł bezpieczeństwa</h2>
    <p class="muted">
      Próby dostępu do katalogu innego użytkownika. Każda operacja powinna zostać zablokowana przez reguły Storage.
    </p>

    <div class="test-form">
      <label>
        Katalog użytkownika
        <select v-model="targetUid">
          <option v-for="u in others" :key="u.uid" :value="u.uid">{{ u.name }} ({{ u.email }})</option>
        </select>
      </label>
      <label>
        Nazwa pliku (do pobrania i usunięcia)
        <input v-model.trim="fileName" placeholder="np. pies.jpg" />
      </label>
    </div>
    <p class="muted small">Ścieżka: <code>/pictures/{{ targetUid }}/{{ fileName || '...' }}</code></p>

    <div class="test-buttons">
      <button class="secondary" @click="run('Wyświetlenie zawartości katalogu', tryList)">Wyświetl katalog</button>
      <button class="secondary" :disabled="!fileName" @click="run('Pobranie pliku', tryDownload)">Pobierz plik</button>
      <button class="secondary" :disabled="!fileName" @click="run('Usunięcie pliku', tryDelete)">Usuń plik</button>
      <button class="secondary" @click="run('Dodanie zdjęcia do katalogu', tryUpload)">Dodaj zdjęcie</button>
    </div>

    <h3>Dodatkowy test we własnym katalogu</h3>
    <div class="test-buttons">
      <button class="secondary" @click="run('Dodanie pliku tekstowego do własnego katalogu', tryTextUpload)">
        Dodaj plik .txt (nie jest zdjęciem)
      </button>
    </div>

    <ul v-if="results.length" class="results">
      <li v-for="(r, i) in results" :key="i" :class="r.ok ? 'success' : 'error'">
        <strong>{{ r.ok ? 'DOZWOLONE' : 'ODMOWA' }}</strong>
        <span>{{ r.label }}: <code>{{ r.path }}</code></span>
        <span class="detail">{{ r.detail }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { ref as storageRef, listAll, getBlob, deleteObject, uploadBytes } from 'firebase/storage';
import { storage, userFolder } from '../firebase';
import { describeError } from '../errors';

const props = defineProps({
  uid: { type: String, required: true },
  users: { type: Array, required: true }
});

const others = computed(() => props.users.filter((u) => u.uid !== props.uid));
const targetUid = ref('');
const fileName = ref('');
const results = ref([]);

watch(others, (list) => { if (!targetUid.value && list.length) targetUid.value = list[0].uid; }, { immediate: true });

const targetPath = (name) => `${userFolder(targetUid.value)}/${name}`;

// Minimalny obraz PNG 1x1 piksel, używany przy próbie zapisu.
function tinyPng() {
  const b64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

// Każdy test zwraca ścieżkę, której dotyczy, oraz funkcję wykonującą operację.
const tryList = () => {
  const path = userFolder(targetUid.value);
  return [path, async () => `Plików w katalogu: ${(await listAll(storageRef(storage, path))).items.length}`];
};

const tryDownload = () => {
  const path = targetPath(fileName.value);
  return [path, async () => `Pobrano ${(await getBlob(storageRef(storage, path))).size} B`];
};

const tryDelete = () => {
  const path = targetPath(fileName.value);
  return [path, async () => { await deleteObject(storageRef(storage, path)); return 'Plik usunięty'; }];
};

const tryUpload = () => {
  const path = targetPath('obcy-plik.png');
  return [path, async () => {
    await uploadBytes(storageRef(storage, path), tinyPng(), { contentType: 'image/png' });
    return 'Plik zapisany';
  }];
};

const tryTextUpload = () => {
  const path = `${userFolder(props.uid)}/notatka.txt`;
  return [path, async () => {
    await uploadBytes(storageRef(storage, path), new Blob(['To nie jest zdjęcie']), { contentType: 'text/plain' });
    return 'Plik zapisany';
  }];
};

async function run(label, test) {
  const [path, action] = test();
  try {
    results.value.unshift({ ok: true, label, path, detail: await action() });
  } catch (err) {
    results.value.unshift({ ok: false, label, path, detail: describeError(err) });
  }
}
</script>
