<script setup lang="ts">
import { ref } from 'vue';
import { authService } from '@/services/authService';
import BaseInput from '@/components/ui/BaseInput.vue';

const username = ref('');
const password = ref('');
const loading = ref(false);
const error = ref<string | null>(null);

const handleLogin = async () => {
  loading.value = true;
  error.value = null;

  try {
    const { code, message, data } = await authService.login(username.value, password.value);
    if (code != 200) {
        error.value = message;
        return;
    }
    localStorage.setItem('token', data.username);
    alert(`Welcome, ${data.full_name}!`);
    // Router logic: router.push('/dashboard')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="login-page">
    <form @submit.prevent="handleLogin">
      <h1>Login</h1>
      <p v-if="error" class="error">{{ error }}</p>

      <BaseInput 
        label="Username" 
        v-model="username" 
        type="text" 
      />
      
      <BaseInput 
        label="Password" 
        v-model="password" 
        type="password" 
      />

      <button type="submit" :disabled="loading">
        {{ loading ? 'Signing in...' : 'Login' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.login-page { max-width: 400px; margin: 50px auto; padding: 20px; border: 1px solid #eee; border-radius: 8px; }
.error { color: red; font-size: 0.9rem; }
button { width: 100%; padding: 10px; background: #42b883; color: white; border: none; cursor: pointer; }
button:disabled { background: #ccc; }
</style>