<script setup lang="ts">
import type { Filme } from '../types/filmes'

defineProps<{
    filme: Filme
}>()
</script>

<template>
    <div class="filme-card">
        <img :src="filme.poster" class="poster">
        <div class="info">
            <h3>{{ filme.titulo }}</h3>
            <p>{{ filme.ano }} - {{ filme.diretor }}</p>
            <p class="genero">{{ filme.genero }}</p>
        </div>
    </div>
</template>

<style scoped>
.poster {
    display: block;
    border-radius: 8px;
    width: 100%;
    aspect-ratio: 259 / 392;
    object-fit: cover;
}

.info {
    padding: 10px;
    box-sizing: border-box;
}
.info h3 {
    font-family: "Archivo Black";
    font-size: 15px;
    color: white;
}
.info p {
    font-family: "Manrope";
    font-size: 13px;
    color: #FFD0B0;
}
.genero {
    font-family: "IBM Plex Mono";
}
</style>