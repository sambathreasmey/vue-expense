<script setup lang="ts">
defineProps<{
  label: string;
  modelValue: string;
  type?: string;
}>();

defineEmits(['update:modelValue']);
</script>

<template>
  <div class="input-group">
    <label>{{ label }}</label>
    <input 
      :type="type || 'text'"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      required
    />
  </div>
</template>

<style scoped>
.input-group { margin-bottom: 1rem; text-align: left; }
label { display: block; margin-bottom: 0.5rem; font-weight: bold; }
input { width: 100%; padding: 0.75rem; border: 1px solid #ccc; border-radius: 4px; }
</style>