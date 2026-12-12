<script setup lang="ts">
defineProps<{
    aberto: boolean
}>();

defineEmits(['fechar']);
</script>

<template>
    <div v-if="aberto" class="modal-overlay">
        <div class="modal">
            <h2>Meu perfil</h2>

            <button @click="$emit('fechar')">
                Fechar
            </button>
        </div>
    </div>
</template>