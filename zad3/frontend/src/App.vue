<script setup>
import { onMounted, ref } from 'vue';
import { httpsCallable } from 'firebase/functions';
import { functions } from './firebase';

const result = ref(null);
const loading = ref(false);
const error = ref('');

async function loadCourses() {
  loading.value = true;
  error.value = '';
  try {
    const getCourseInfo = httpsCallable(functions, 'getCourseInfo');
    const response = await getCourseInfo();
    result.value = response.data;
  } catch (cause) {
    error.value = 'Nie udało się pobrać danych. Upewnij się, że emulatory Firebase są uruchomione.';
    console.error(cause);
  } finally {
    loading.value = false;
  }
}

onMounted(loadCourses);
</script>

<template>
  <main class="page-shell">
    <header class="topbar">
      <a class="brand" href="#top" aria-label="Strona główna">
        <span class="brand-mark">F</span>
        <span>Firebase Lab</span>
      </a>
      <span class="environment"><i></i> Środowisko lokalne</span>
    </header>

    <section id="top" class="hero">
      <p class="eyebrow">FRONTEND + CLOUD FUNCTIONS</p>
      <h1>Katalog kursów</h1>
      <p class="subtitle">Przykładowe dane pobrane przez Vue z funkcji backendowej Firebase.</p>
      <button class="refresh" type="button" :disabled="loading" @click="loadCourses">
        <span aria-hidden="true">↻</span> {{ loading ? 'Pobieranie…' : 'Pobierz dane ponownie' }}
      </button>
    </section>

    <section class="content" aria-live="polite">
      <div v-if="loading && !result" class="message">Łączenie z emulatorem Cloud Functions…</div>
      <div v-else-if="error" class="message error">
        <strong>Brak połączenia</strong><span>{{ error }}</span>
      </div>
      <template v-else-if="result">
        <div class="section-heading">
          <div>
            <p class="eyebrow">DANE Z BACKENDU</p>
            <h2>{{ result.title }}</h2>
          </div>
          <span class="source-tag"><span class="pulse"></span>{{ result.source }}</span>
        </div>
        <div class="course-grid">
          <article v-for="(course, index) in result.courses" :key="course.id" class="course-card">
            <div class="card-top"><span class="course-index">0{{ index + 1 }}</span><span class="level">{{ course.level }}</span></div>
            <h3>{{ course.name }}</h3>
            <dl>
              <div><dt>Prowadzący</dt><dd>{{ course.lecturer }}</dd></div>
              <div><dt>Czas trwania</dt><dd>{{ course.duration }}</dd></div>
            </dl>
          </article>
        </div>
      </template>
    </section>

    <footer><span>Projekt demonstracyjny Firebase</span><span>Vue · Cloud Functions Emulator</span></footer>
  </main>
</template>
