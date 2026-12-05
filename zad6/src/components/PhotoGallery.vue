<template>
  <section class="card">
    <div class="section-head">
      <h2>Moje zdjęcia</h2>
      <code class="path">/{{ folder }}/</code>
    </div>

    <label class="upload">
      <input type="file" accept="image/*" multiple :disabled="uploading" @change="uploadImages" />
      <span>{{ uploading ? 'Wysyłanie...' : 'Dodaj zdjęcia' }}</span>
    </label>

    <p v-if="message" class="msg" :class="messageType">{{ message }}</p>

    <div v-if="selected" class="preview">
      <div class="preview-head">
        <strong>{{ selected.name }}</strong>
        <button class="secondary" @click="selected = null">Zamknij podgląd</button>
      </div>
      <img :src="selected.url" :alt="selected.name" />
    </div>

    <p v-if="loading" class="muted">Wczytywanie...</p>
    <p v-else-if="!images.length" class="muted">Brak zdjęć w katalogu. Dodaj pierwsze zdjęcie.</p>

    <table v-else class="gallery">
      <thead>
        <tr>
          <th>Miniatura</th>
          <th>Nazwa</th>
          <th>Rozmiar</th>
          <th>Dodano</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="img in images" :key="img.fullPath">
          <td>
            <img class="thumb" :src="img.url" :alt="img.name" title="Powiększ" @click="selected = img" />
          </td>
          <td class="name">{{ img.name }}</td>
          <td>{{ formatSize(img.size) }}</td>
          <td>{{ formatDate(img.created) }}</td>
          <td class="actions">
            <button class="secondary" @click="downloadImage(img)">Pobierz</button>
            <button class="danger" @click="deleteImage(img)">Usuń</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import {
  ref as storageRef,
  uploadBytes,
  listAll,
  getMetadata,
  getDownloadURL,
  getBlob,
  deleteObject
} from 'firebase/storage';
import { storage, userFolder } from '../firebase';
import { describeError } from '../errors';

const props = defineProps({ uid: { type: String, required: true } });

const folder = userFolder(props.uid);
const images = ref([]);
const selected = ref(null);
const loading = ref(false);
const uploading = ref(false);
const message = ref('');
const messageType = ref('info');

function show(text, type = 'info') {
  message.value = text;
  messageType.value = type;
}

async function fetchImages() {
  loading.value = true;
  try {
    const result = await listAll(storageRef(storage, folder));
    images.value = await Promise.all(
      result.items.map(async (item) => {
        const [meta, url] = await Promise.all([getMetadata(item), getDownloadURL(item)]);
        return { name: item.name, fullPath: item.fullPath, size: meta.size, created: meta.timeCreated, url };
      })
    );
    images.value.sort((a, b) => a.name.localeCompare(b.name));
  } catch (err) {
    show(describeError(err), 'error');
  } finally {
    loading.value = false;
  }
}

async function uploadImages(event) {
  const files = [...event.target.files];
  if (!files.length) return;
  uploading.value = true;
  try {
    for (const file of files) {
      const fileRef = storageRef(storage, `${folder}/${file.name}`);
      await uploadBytes(fileRef, file, { contentType: file.type });
    }
    show(`Dodano: ${files.map((f) => f.name).join(', ')}`, 'success');
    await fetchImages();
  } catch (err) {
    show(describeError(err), 'error');
  } finally {
    uploading.value = false;
    event.target.value = '';
  }
}

async function downloadImage(img) {
  try {
    // getBlob pobiera plik przez API Storage, więc żądanie przechodzi przez reguły bezpieczeństwa.
    const blob = await getBlob(storageRef(storage, img.fullPath));
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = img.name;
    a.click();
    URL.revokeObjectURL(url);
    show(`Pobrano: ${img.name}`, 'success');
  } catch (err) {
    show(describeError(err), 'error');
  }
}

async function deleteImage(img) {
  if (!confirm(`Usunąć ${img.name}?`)) return;
  try {
    await deleteObject(storageRef(storage, img.fullPath));
    if (selected.value?.fullPath === img.fullPath) selected.value = null;
    show(`Usunięto: ${img.name}`, 'success');
    await fetchImages();
  } catch (err) {
    show(describeError(err), 'error');
  }
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

const formatDate = (iso) => new Date(iso).toLocaleString('pl-PL');

onMounted(fetchImages);
</script>
