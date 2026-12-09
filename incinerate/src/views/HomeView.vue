<script setup lang="ts">
import { filmes } from '../data/filmesData'
import burnlist from '../assets/icons/listadd.svg'
import rate from '../assets/icons/ratecomb.svg'

const idsCarrossel = [1, 2, 3]
const filmesCarrossel = filmes.filter(filme =>
    idsCarrossel.includes(filme.id)
)
</script>

<template>
    <div id="carouselExample" class="carousel slide carrossel-home">
        <div class="carousel-inner">
            <div v-for="(filme, index) in filmesCarrossel" :key="filme.id" class="carousel-item" :class="{ active: index === 0 }">
                <img :src="filme.carrossel" class="d-block w-100" :alt="filme.titulo">
                <div class="conteudo-slide">
                    <div class="informacoes">
                        <h2>{{ filme.titulo }}</h2>
                        <p>{{ filme.sinopse }}</p>
                    </div>

                    <div class="botoes">
                        <button class="avaliacao"><img :src="rate" alt="">Rate Combustion</button>
                        <button class="burnlist"><img :src="burnlist" alt="">Burn List</button>
                    </div>
                </div>
            </div>
        </div>

        <button class="carousel-control-prev" type="button"
            data-bs-target="#carouselExample" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Anterior</span>
        </button>

        <button class="carousel-control-next" type="button"
            data-bs-target="#carouselExample" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Próximo</span>
        </button>
    </div>

    <section>
        <h2>Trending Heats</h2>
        <p>Films burning up, discussions, igniting debates and dominating the community index.</p>
        <div>
            <!-- AQUI VAI SER PRA COLOCAR OS FILMES COM V-FOR E DIV -->
        </div>
    </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Manrope:wght@200..800&family=Raleway:ital,wght@0,100..900;1,100..900&family=Space+Grotesk:wght@300..700&family=Spline+Sans+Mono:ital,wght@0,300..700;1,300..700&display=swap');
.carousel {
    width: 979px;
    height: 476px;
}

.carousel-inner {
    border-radius: 8px;
    overflow: hidden;
}
.carousel-item {
    position: relative;
}
.conteudo-slide {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: end;
    padding: 40px;
}
.informacoes {
    color: white;
    width: 430px;
}
.informacoes h2 {
    font-family: "Archivo Black";
    font-size: 25px;
}
.informacoes p {
    font-family: "Manrope";
    font-size: 13px;
}
.botoes {
    background-color: #171313;
    border: solid 1px #332C2C;
    border-radius: 20px;
    padding: 20px;
    width: 230px;
    display: flex;
    flex-direction: column;
    gap: 15px;
}
.botoes button {
    padding: 5px;
    border-radius: 6px;
    font-family: "Raleway";
    font-weight: bold;
    font-size: 12px;
}
.botoes button img {
    margin: 4px;
}
.avaliacao {
    border: None;
    background-color: #FF572E;
    color: #171313;
}
.burnlist {
    border: solid 1px #332C2C;
    background-color: #252020;
    color: #F5F0E8;
}
section h2 {
    font-family: "Space Grotesk";
    color: white;
}
section p {
    font-family: "Manrope";
    color: #8E8885;
}
</style>