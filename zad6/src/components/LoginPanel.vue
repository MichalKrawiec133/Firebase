<template>
  <section class="card login">
    <h2>Logowanie</h2>
    <p class="muted">Wybierz jednego z użytkowników. Wszyscy mają to samo, stałe hasło.</p>

    <p v-if="usersError" class="msg error">{{ usersError }}</p>

    <form v-else @submit.prevent="login">
      <label>
        Użytkownik
        <select v-model="email" required>
          <option v-for="u in users" :key="u.uid" :value="u.email">{{ u.name }} ({{ u.email }})</option>
        </select>
      </label>
      <label>
        Hasło
        <input type="password" :value="SHARED_PASSWORD" readonly />
      </label>
      <button type="submit" :disabled="busy || !email">{{ busy ? 'Logowanie...' : 'Zaloguj' }}</button>
    </form>

    <p v-if="error" class="msg error">{{ error }}</p>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, SHARED_PASSWORD } from '../firebase';
import { describeError } from '../errors';

const props = defineProps({
  users: { type: Array, required: true },
  usersError: { type: String, default: '' }
});

const email = ref('');
const busy = ref(false);
const error = ref('');

watch(
  () => props.users,
  (list) => {
    if (!email.value && list.length) email.value = list[0].email;
  },
  { immediate: true }
);

async function login() {
  busy.value = true;
  error.value = '';
  try {
    await signInWithEmailAndPassword(auth, email.value, SHARED_PASSWORD);
  } catch (err) {
    error.value = describeError(err);
  } finally {
    busy.value = false;
  }
}
</script>
