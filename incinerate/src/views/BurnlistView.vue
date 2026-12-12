<script setup lang="ts">
import { useBurnListStore } from '../stores/useBurnListStore'
import { filmes } from '../data/filmesData'
import fechar from '../assets/icons/fechar.png'

const burnListStore = useBurnListStore()
</script>

<template>
    <div class="burnlist">
        <div v-for="filme in filmes.filter(filme => burnListStore.burnList.includes(filme.id))" :key="filme.id" class="card-burnlist">
            <div class="cabecalho-card">
                <h2>Avaliação</h2>
                <button class="botao-excluir" type="button" @click="burnListStore.removerFilme(filme.id)"><img :src="fechar" alt=""></button>
            </div>

            <a href="">@Egito</a>
            <p>Comentário da pessoa</p>

            <div class="informacoes-filme">
                <p>{{ filme.titulo }}</p>
                <p class="aprovacao">{{ filme.aprovacao }} de aprovação</p>
            </div>
        </div>

        <p v-if="burnListStore.burnList.length === 0">Sua Burnlist está vazia.</p>
    </div>
</template>

<style scoped>
.burnlist {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    border: 2px solid #332C2C;
    border-radius: 5px;
    padding: 24px;
    font-family: "Spline Sans Mono";
    color: white;
}
.card-burnlist {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    min-height: 180px;
    box-sizing: border-box;
    padding: 20px;
    margin-bottom: 20px;
    background-color: #252020;
    border-radius: 8px;
}
.cabecalho-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.cabecalho-card h2 {
    font-family: "Spline Sans Mono";
    font-size: 20px;
    color: white;
    margin: 0;
}
.botao-excluir {
    width: 24px;
    height: 24px;
    padding: 0;
    border: none;
    background: transparent;
}
.botao-excluir img {
    width: 100%;
    height: 100%;
}
.botao-excluir:hover {
    transform: scale(1.1);
    transition: transform 0.2s ease;
}
.card-burnlist p, .card-burnlist a {
    text-decoration: none;
    font-family: "Spline Sans Mono";
    font-size: 14px;
    color: #8E8885;
    margin: 5px 0;
}
.card-burnlist a:hover {
    color: white;
}
.informacoes-filme {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 15px;
    font-family: "Spline Sans Mono";
    font-size: 16px;
}
.informacoes-filme p {
    color: white;
}
p.aprovacao {
    color: #FF572E;
}
</style>