<template>
  <div class="page">
    <header class="topbar">
      <h1>Prywatny schowek zdjęć</h1>
      <span class="badge">Firebase Emulator</span>
    </header>

    <p v-if="!ready" class="muted">Łączenie z emulatorem...</p>

    <LoginPanel v-else-if="!user" :users="users" :users-error="usersError" />

    <template v-else>
      <section class="card user-bar">
        <div>
          <div class="user-name">{{ currentName }}</div>
          <div class="muted">{{ user.email }}</div>
          <div class="muted small">UID: <code>{{ user.uid }}</code></div>
        </div>
        <button class="secondary" @click="logout">Wyloguj</button>
      </section>

      <PhotoGallery :key="user.uid" :uid="user.uid" />

      <AccessTest :key="'test-' + user.uid" :uid="user.uid" :users="users" />
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import LoginPanel from './components/LoginPanel.vue';
import PhotoGallery from './components/PhotoGallery.vue';
import AccessTest from './components/AccessTest.vue';

const user = ref(null);
const ready = ref(false);
const users = ref([]);
const usersError = ref('');

const currentName = computed(
  () => users.value.find((u) => u.uid === user.value?.uid)?.name ?? user.value?.displayName ?? 'Użytkownik'
);

let unsubscribe;

onMounted(async () => {
  unsubscribe = onAuthStateChanged(auth, (u) => {
    user.value = u;
    ready.value = true;
  });

  try {
    const res = await fetch('/users.json', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    users.value = await res.json();
  } catch {
    usersError.value = 'Brak listy użytkowników. Uruchom emulatory, a potem npm run seed.';
  }
});

onUnmounted(() => unsubscribe?.());

const logout = () => signOut(auth);
</script>
