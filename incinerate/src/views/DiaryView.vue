<script setup lang="ts">
import { ref } from 'vue'
import { filmes } from '../data/filmesData'
import FilmeCard from '../components/FilmeCard.vue'
import seta from '../assets/icons/Setinha.svg'

</script>

<template>
    <div class="diary">
        <div class="metricas">
            <div class="metrica_esquerda">
                
            </div>
            <div class="metrica_direita">

            </div>
            <div class="visualizar_perfil">
                <RouterLink to="/perfil">Visualizar Perfil</RouterLink>
            </div>
        </div>
    </div>
</template>

<style scoped>
.metricas {
    display: flex;
    gap: 2vw;
    background-color: #252020;
    border: 2px solid #332C2C;
}
</style>